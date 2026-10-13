import{freshPalaceEnding,palaceEndingContract}from'../../data/oasis/palaceEnding.js';import{palaceEndingDemoMoment}from'../../data/oasis/palaceEndingDemo.js';import{palaceEndingRegistrationCommandAction,palaceEndingRegistrationRetainsEarlier}from'../../data/oasis/PalaceEndingRegistrationBridge.js';
const coastalPlayerIntegrationDistrict=id=>{const d=coastalPlayerIntegrationDistrict_ALL(id);return d&&["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar"].includes(d.id)?d:null;};
const COASTAL_PLAYER_INTEGRATION_DISTRICTS=COASTAL_PLAYER_INTEGRATION_DISTRICTS_ALL.filter(d=>["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar"].includes(d.id));
import {COASTAL_PLAYER_INTEGRATION_DISTRICTS as COASTAL_PLAYER_INTEGRATION_DISTRICTS_ALL,coastalPlayerIntegrationDistrict as coastalPlayerIntegrationDistrict_ALL} from '../../data/oasis/coastalPlayerIntegrationRegistry.js';
import {coastalPlayerIntegrationCommand as connectedCoastalCommand,coastalPlayerIntegrationTrial} from '../../data/oasis/coastalPlayerIntegrationActions.js';
import {rememberCoastalPlayerIntegration} from './openingSlice.js';
import {freshCoastalBoatyard,validateCoastalBoatyard} from '../../data/oasis/coastalBoatyard.js';
import {coastalBoatyardDemoMoment} from '../../data/oasis/coastalBoatyardDemo.js';
import {coastalBoatyardStoryReady} from '../../data/oasis/coastalBoatyardReadiness.js';
import {coastalBoatyardAvailable} from '../../data/oasis/coastalBoatyardCommands.js';
import {coastalBoatyardCommandAction,coastalBoatyardTrialAction} from '../../data/oasis/coastalBoatyardPlayerBridge.js';
import {rememberCoastalBoatyard} from './openingSlice.js';
import {validateCoastalArrival,freshCoastalArrival} from '../../data/oasis/coastalArrival.js';
import {coastalArrivalCommandResult} from '../../data/oasis/coastalArrivalSave.js';
import {coastalArrivalDemoMoment} from '../../data/oasis/coastalArrivalDemo.js';
import {coastalArrivalReadiness,coastalArrivalStoryReady} from '../../data/oasis/coastalArrivalReadiness.js';
import {coastalArrivalAvailable} from '../../data/oasis/coastalArrivalCommands.js';
import {rememberCoastalArrival} from './openingSlice.js';
import {freshMountainScholar,applyMountainScholarEvent} from '../../data/oasis/mountainScholar.js';
import {canonicalMountainScholarCommand} from '../../data/oasis/mountainScholarCommands.js';
import {freshMountainPass,applyMountainPassEvent} from '../../data/oasis/mountainPass.js';
import {mountainPassDemoMoment} from '../../data/oasis/mountainPassDemo.js';
import {canonicalMountainPassCommand} from '../../data/oasis/mountainPassCommands.js';
import {mountainPassStoryReady,mountainPassReadiness} from '../../data/oasis/mountainPassReadiness.js';
import {mountainPassAvailable} from '../../data/oasis/mountainPassWorkCommands.js';
import {rememberMountainPass} from './openingSlice.js';
import {freshMountainShelter,applyMountainShelterEvent} from '../../data/oasis/mountainShelter.js';
import {mountainShelterDemoMoment} from '../../data/oasis/mountainShelterDemo.js';
import {canonicalMountainShelterCommand} from '../../data/oasis/mountainShelterCommands.js';
import {mountainShelterStoryReady,mountainShelterReadiness} from '../../data/oasis/mountainShelterReadiness.js';
import {mountainShelterAvailable} from '../../data/oasis/mountainShelterWorkCommands.js';
import {rememberMountainShelter} from './openingSlice.js';
import {freshMountainWeather,applyMountainWeatherEvent} from '../../data/oasis/mountainWeather.js';
import {mountainWeatherDemoMoment} from '../../data/oasis/mountainWeatherDemo.js';
import {canonicalMountainWeatherCommand} from '../../data/oasis/mountainWeatherCommands.js';
import {mountainWeatherStoryReady,mountainWeatherReadiness} from '../../data/oasis/mountainWeatherReadiness.js';
import {mountainWeatherAvailable} from '../../data/oasis/mountainWeatherWorkCommands.js';
import {rememberMountainWeather} from './openingSlice.js';
import {freshMountainHearth,applyMountainHearthEvent} from '../../data/oasis/mountainHearth.js';
import {mountainHearthDemoMoment} from '../../data/oasis/mountainHearthDemo.js';
import {canonicalMountainHearthCommand} from '../../data/oasis/mountainHearthCommands.js';
import {mountainHearthStoryReady,mountainHearthReadiness} from '../../data/oasis/mountainHearthReadiness.js';
import {mountainHearthAvailable} from '../../data/oasis/mountainHearthWorkCommands.js';
import {rememberMountainHearth} from './openingSlice.js';
import {canonicalBedouinScholarCommand} from '../../data/oasis/bedouinScholar.js';
import {freshMountainHealer,applyMountainHealerEvent} from '../../data/oasis/mountainHealer.js';
import {mountainHealerDemoMoment} from '../../data/oasis/mountainHealerDemo.js';
import {canonicalMountainHealerCommand} from '../../data/oasis/mountainHealerCommands.js';
import {mountainHealerStoryReady,mountainHealerReadiness} from '../../data/oasis/mountainHealerReadiness.js';
import {mountainHealerAvailable} from '../../data/oasis/mountainHealerWorkCommands.js';
import {rememberMountainHealer} from './openingSlice.js';
import {freshMountainArrival,applyMountainArrivalEvent} from '../../data/oasis/mountainArrival.js';
import {mountainArrivalDemoMoment} from '../../data/oasis/mountainArrivalDemo.js';
import {canonicalMountainArrivalCommand} from '../../data/oasis/mountainArrivalCommands.js';
import {mountainArrivalStoryReady,mountainArrivalReadiness} from '../../data/oasis/mountainArrivalReadiness.js';
import {mountainArrivalAvailable} from '../../data/oasis/mountainArrivalWorkCommands.js';
import {rememberMountainArrival,startOpeningTrial} from './openingSlice.js';
import {freshBedouinDeparture,applyBedouinDepartureEvent} from '../../data/oasis/bedouinDeparture.js';
import {bedouinDepartureDemoMoment} from '../../data/oasis/bedouinDepartureDemo.js';
import {canonicalBedouinDepartureCommand} from '../../data/oasis/bedouinDepartureCommands.js';
import {rememberBedouinDeparture} from './openingSlice.js';
import {freshBedouinStars,applyBedouinStarsEvent} from '../../data/oasis/bedouinStars.js';
import {bedouinStarsDemoMoment} from '../../data/oasis/bedouinStarsDemo.js';
import {canonicalBedouinStarsCommand} from '../../data/oasis/bedouinStarsCommands.js';
import {rememberBedouinStars} from './openingSlice.js';
import {freshBedouinStories,applyBedouinStoriesEvent} from '../../data/oasis/bedouinStories.js';
import {bedouinStoriesDemoMoment} from '../../data/oasis/bedouinStoriesDemo.js';
import {canonicalBedouinStoriesCommand} from '../../data/oasis/bedouinStoriesCommands.js';
import {rememberBedouinStories} from './openingSlice.js';
import {freshBedouinWeavers,applyBedouinWeaversEvent} from '../../data/oasis/bedouinWeavers.js';
import {bedouinWeaversDemoMoment} from '../../data/oasis/bedouinWeaversDemo.js';
import {canonicalBedouinWeaversCommand} from '../../data/oasis/bedouinWeaversCommands.js';
import {rememberBedouinWeavers} from './openingSlice.js';
import {freshBedouinHerds,applyBedouinHerdsEvent} from '../../data/oasis/bedouinHerds.js';
import {bedouinHerdsDemoMoment} from '../../data/oasis/bedouinHerdsDemo.js';
import {canonicalBedouinHerdsCommand} from '../../data/oasis/bedouinHerdsCommands.js';
import {rememberBedouinHerds} from './openingSlice.js';
import {freshBedouinWelcome,applyBedouinWelcomeEvent} from '../../data/oasis/bedouinWelcome.js';
import {bedouinWelcomeDemoMoment} from '../../data/oasis/bedouinWelcomeDemo.js';
import {canonicalBedouinWelcomeCommand} from '../../data/oasis/bedouinWelcomeCommands.js';
import {rememberBedouinWelcome,rememberHarvest} from './openingSlice.js';
import {canonicalHarvestCommand} from '../../data/oasis/harvestCommands.js';
import {freshHarvest,applyHarvestEvent} from '../../data/oasis/harvest.js';
import {rememberFarmWorkshops} from './openingSlice.js';
import {freshFarmWorkshops,applyFarmWorkshopsEvent} from '../../data/oasis/farmWorkshops.js';
import {canonicalFarmWorkshopsCommand} from '../../data/oasis/farmWorkshopsCommands.js';
import {rememberAnimalCare} from './openingSlice.js';
import {freshAnimalCare,applyAnimalCareEvent} from '../../data/oasis/animalCare.js';
import {canonicalAnimalCareCommand} from '../../data/oasis/animalCareCommands.js';
import {rememberOrchard} from './openingSlice.js';
import {freshOrchard,applyOrchardEvent,orchardOrder,ORCHARD_LOTS,ORCHARD_TALK_WORDS,ORCHARD_READING,writtenOrchardReply} from '../../data/oasis/orchard.js';
import {rememberCanal} from './openingSlice.js';
import {freshCanal,applyCanalEvent,canalOrder,CANAL_TALK_WORDS,CANAL_READING,writtenCanalReply} from '../../data/oasis/canalJunction.js';
import {rememberFarmVillage} from './openingSlice.js';
import {freshFarmVillage,applyFarmVillageEvent,farmVillageOrder,FARM_VILLAGE_TALK_WORDS,FARM_VILLAGE_READING,writtenFarmVillageReply} from '../../data/oasis/farmVillage.js';
import {rememberCouncil} from './openingSlice.js';
import {freshCouncil,applyCouncilEvent,councilOrder,councilSpeaker,COUNCIL_TALK_WORDS,COUNCIL_READING,writtenCouncilReply} from '../../data/oasis/council.js';
import {freshEvening,applyEveningEvent,eveningOrder,EVENING_READING,writtenEveningReply} from '../../data/oasis/evening.js';
import {rememberEvening} from './openingSlice.js';
import {freshExchange,applyExchangeEvent,exchangeOrder,EXCHANGE_READING,writtenExchangeReply} from '../../data/oasis/exchange.js';
import {rememberExchange} from './openingSlice.js';
import {freshMakers,applyMakerEvent,makerOrder,MAKER_JOBS,MAKER_READING,writtenMakerReply,makerWorkDue} from '../../data/oasis/makers.js';
import {rememberMakers} from './openingSlice.js';
import {freshProvisions,applyProvisionEvent,provisionOrder,PROVISION_READING,writtenProvisionReply} from '../../data/oasis/provisions.js';
import {rememberProvisions} from './openingSlice.js';
import {freshMarketArrival,applyMarketArrivalEvent,marketOrder,MARKET_READING,writtenMarketArrivalReply} from '../../data/oasis/marketArrival.js';
import {rememberMarketArrival} from './openingSlice.js';
import {freshArchives,applyArchivesEvent,archiveAccount,ARCHIVE_READING,ARCHIVE_STAMPS,writtenArchiveReply} from '../../data/oasis/archives.js';
import {rememberArchives} from './openingSlice.js';
import {freshObservatory,applyObservatoryEvent,observationOf,OBSERVATORY_MARKS,OBSERVATORY_PERSONAL,writtenObservatoryReply} from '../../data/oasis/observatory.js';
import {rememberObservatory} from './openingSlice.js';
import {freshScriptSchool,applyScriptEvent,scriptRequest,SCRIPT_REQUESTS,SCRIPT_AGREEMENT,SCRIPT_PRACTICE,writtenScriptReply} from '../../data/oasis/scriptSchool.js';
import {rememberScriptSchool} from './openingSlice.js';
import {freshCatalogue,applyCatalogueEvent,CATALOGUE_TALK_WORDS,CATALOGUE_POINTING,writtenCatalogueReply} from '../../data/oasis/catalogue.js';
import {rememberCatalogue} from './openingSlice.js';
import { freshBinders,applyBindersEvent,BINDERS_TALK_WORDS,BINDER_VOWELS,writtenBinderReply } from '../../data/oasis/binders.js';
import { rememberBinders } from './openingSlice.js';
import { freshLibraryEntrance,applyLibraryEvent,libraryVisitor,libraryRequestsReady,writtenLibraryReply,JOINED_WORDS } from '../../data/oasis/libraryEntrance.js';
import { rememberLibraryEntrance } from './openingSlice.js';
import { freshCampaignJourney,applyCampaignEvent } from '../../data/oasis/campaignJourney.js';
import {canonicalFarmlandScholarCommand} from '../../data/oasis/farmlandScholar.js';
import { freshDeparture,applyDepartureEvent,DEPARTURE_TRIPS,departureReady,writtenDeparture } from '../../data/oasis/caravanDeparture.js';
import { rememberCaravanSurvey } from './openingSlice.js';
import { freshCaravan,applyCaravanEvent,CARAVAN_MARKERS,caravanReady,writtenDirection } from '../../data/oasis/caravan.js';
import { freshScholars, CATALOGUE_LABELS, CATALOGUE_WORDS, scholarsReady, writtenCatalogue } from '../../data/oasis/scholars.js';
import { freshTownRecords,applyRecordEvent,RECORD_TALK_WORDS,TOWN_RECORDS,taughtRecordWords,writtenRecordReply } from '../../data/oasis/townRecords.js';
import { NATIVE_WORDS } from '../../data/oasis/roadCurriculum.js';
import { freshSouk, SOUK_TALK, SOUK_SHOP_WORDS, soukSpec, soukReady, soukOpen, writtenSoukReply } from '../../data/oasis/souk.js';
import { freshMarket,MARKET_GOODS,MARKET_PRICES,marketPrice,marketReady,writtenMarketReply } from '../../data/oasis/soukMarket.js';
import { freshSpringRoute, SPRING_ROUTE_TALK, SPRING_OUTLETS, springRouteReady, routeAnswer } from '../../data/oasis/springRoute.js';
import { freshSpring, SPRING_ECHO_WORDS } from '../../data/oasis/spring.js';
import { createSlice } from '@reduxjs/toolkit';
import { freshOasisJourney, freshGroves,validateOasisJourney } from '../../data/oasis/journey.js';
import { IS_DEMO } from '../../services/playMode.js';
import { freshGroveReading, GROVE_ARTICLES, GROVE_LABELS, groveReadingReady, groveStudySpec } from '../../data/oasis/groveReading.js';
const readingOf = (state) => { state.groves ??= freshGroves(); return state.groves.reading ??= freshGroveReading(); };
const springOf = (state) => state.spring ??= freshSpring();
const routeOf = (state) => springOf(state).route ??= freshSpringRoute();
const soukOf=(state) => state.souk ??= freshSouk();
const marketOf=(state) => soukOf(state).market ??= freshMarket();
const slice = createSlice({ name: 'oasisJourney', initialState: freshOasisJourney(), reducers: {
  setPalaceEndingRegistrationState(state,{payload}){const next=validateOasisJourney(payload,{demo:IS_DEMO});if(!palaceEndingRegistrationRetainsEarlier(state,next))return;state.palaceEnding=next.palaceEnding;state.campaign=next.campaign;},
  setDemoPalaceEndingRegistrationMoment(state,{payload}){if(!IS_DEMO)return;const leaf=palaceEndingDemoMoment(payload);if(!leaf)return;state.palaceEnding=leaf;const ending=palaceEndingContract(leaf,{demo:true});if(ending)state.campaign.ending=ending;else delete state.campaign.ending;},
  resetDemoPalaceEndingRegistration(state){if(!IS_DEMO)return;state.palaceEnding=freshPalaceEnding();delete state.campaign.ending;},
  setCoastalPlayerIntegrationState(state,{payload}){const d=coastalPlayerIntegrationDistrict(payload?.id);if(!d)return;if(d.id==="palaceScholar"&&payload.account){const next=validateOasisJourney(payload.account,{demo:IS_DEMO});state.palaceScholar=next.palaceScholar;state.campaign=next.campaign;return;}state[d.id]=d.validate(payload.leaf,{demo:IS_DEMO});if(d.id==='coastalScholar'&&!IS_DEMO&&payload.campaign)state.campaign=payload.campaign;},
  setDemoCoastalPlayerIntegrationMoment(state,{payload}){if(!IS_DEMO)return;const d=coastalPlayerIntegrationDistrict(payload?.id),leaf=d?.demoPreset(payload.chapter,payload.variant);if(leaf){state[d.id]=leaf;if(d.id==="palaceScholar")state.campaign=d.demoCampaign(state.campaign,leaf);}},
  resetDemoCoastalPlayerIntegration(state,{payload}){if(!IS_DEMO)return;const d=coastalPlayerIntegrationDistrict(payload);if(d){state[d.id]=d.fresh();if(d.id==="palaceScholar")state.campaign=d.demoCampaign(state.campaign,state[d.id]);}},
  setCoastalBoatyardState(state,{payload}) {state.coastalBoatyard=validateCoastalBoatyard(payload,{demo:IS_DEMO});},
  resetDemoCoastalBoatyard(state) {if(IS_DEMO)state.coastalBoatyard=freshCoastalBoatyard();},
  setDemoCoastalBoatyardMoment(state,{payload}) {if(IS_DEMO){const next=coastalBoatyardDemoMoment(payload?.id,payload?.variant);if(next)state.coastalBoatyard=next;}},
  setCoastalArrivalState(state,{payload}) {state.coastalArrival=validateCoastalArrival(payload,{demo:IS_DEMO});},
  resetDemoCoastalArrival(state) {if(IS_DEMO)state.coastalArrival=freshCoastalArrival();},
  setDemoCoastalArrivalMoment(state,{payload}) {if(IS_DEMO){const s=coastalArrivalDemoMoment(payload?.id,payload?.variant);if(s)state.coastalArrival=s;}},
  mountainScholarEvent(state,{payload}) {
    const next=JSON.parse(JSON.stringify(state.mountainScholar||freshMountainScholar()));
    if(applyMountainScholarEvent(next,payload))state.mountainScholar=next;
  },
  resetDemoMountainScholar(state) {if(!IS_DEMO)return;state.mountainScholar=freshMountainScholar();const c=state.campaign??=freshCampaignJourney();c.met=c.met.filter(w=>w!=='mountain_village');c.pages=c.pages.filter(w=>w!=='mountain_village');},
  mountainPassEvent(state,{payload}) {
    const next=JSON.parse(JSON.stringify(state.mountainPass||freshMountainPass()));
    if(applyMountainPassEvent(next,payload,{demo:IS_DEMO}))state.mountainPass=next;
  },
  resetDemoMountainPass(state) {if(IS_DEMO)state.mountainPass=freshMountainPass();},
  setDemoMountainPassMoment(state,{payload}) {if(IS_DEMO){const s=mountainPassDemoMoment(payload?.id,payload?.variant,payload?.route,payload?.weatherVariant,payload?.shelterVariant);if(s)state.mountainPass=s;}},
  mountainShelterEvent(state,{payload}) {
    const next=JSON.parse(JSON.stringify(state.mountainShelter||freshMountainShelter()));
    if(applyMountainShelterEvent(next,payload,{demo:IS_DEMO}))state.mountainShelter=next;
  },
  resetDemoMountainShelter(state) {if(IS_DEMO)state.mountainShelter=freshMountainShelter();},
  setDemoMountainShelterMoment(state,{payload}) {if(IS_DEMO){const s=mountainShelterDemoMoment(payload?.id,payload?.variant,payload?.order);if(s)state.mountainShelter=s;}},
  mountainWeatherEvent(state,{payload}) {
    const next=JSON.parse(JSON.stringify(state.mountainWeather||freshMountainWeather()));
    if(applyMountainWeatherEvent(next,payload,{demo:IS_DEMO}))state.mountainWeather=next;
  },
  resetDemoMountainWeather(state) {if(IS_DEMO)state.mountainWeather=freshMountainWeather();},
  setDemoMountainWeatherMoment(state,{payload}) {if(IS_DEMO){const s=mountainWeatherDemoMoment(payload?.id,payload?.variant,payload?.order);if(s)state.mountainWeather=s;}},
  mountainHearthEvent(state,{payload}) {
    const next=JSON.parse(JSON.stringify(state.mountainHearth||freshMountainHearth()));
    if(applyMountainHearthEvent(next,payload,{demo:IS_DEMO}))state.mountainHearth=next;
  },
  resetDemoMountainHearth(state) {if(IS_DEMO)state.mountainHearth=freshMountainHearth();},
  setDemoMountainHearthMoment(state,{payload}) {if(IS_DEMO){const s=mountainHearthDemoMoment(payload?.id,payload?.variant,payload?.order);if(s)state.mountainHearth=s;}},
  mountainHealerEvent(state,{payload}) {
    // The transactional source validator clones plain records; Immer drafts stay at this boundary.
    const next=JSON.parse(JSON.stringify(state.mountainHealer||freshMountainHealer()));
    if(applyMountainHealerEvent(next,payload,{demo:IS_DEMO}))state.mountainHealer=next;
  },
  resetDemoMountainHealer(state) {if(IS_DEMO)state.mountainHealer=freshMountainHealer();},
  setDemoMountainHealerMoment(state,{payload}) {if(IS_DEMO){const s=mountainHealerDemoMoment(payload?.id,payload?.variant,payload?.order);if(s)state.mountainHealer=s;}},
  mountainArrivalEvent(state,{payload}) {applyMountainArrivalEvent(state.mountainArrival??=freshMountainArrival(),payload,{demo:IS_DEMO});},
  resetDemoMountainArrival(state) {if(IS_DEMO)state.mountainArrival=freshMountainArrival();},
  setDemoMountainArrivalMoment(state,{payload}) {if(IS_DEMO){const s=mountainArrivalDemoMoment(payload?.id,payload?.situation);if(s)state.mountainArrival=s;}},
  bedouinDepartureEvent(state,{payload}) {applyBedouinDepartureEvent(state.campDeparture??=freshBedouinDeparture(),payload,{demo:IS_DEMO});},
  resetDemoBedouinDeparture(state) {if(IS_DEMO)state.campDeparture=freshBedouinDeparture();},
  setDemoBedouinDepartureMoment(state,{payload}) {if(IS_DEMO){const s=bedouinDepartureDemoMoment(payload?.id,payload?.order,payload?.lastLandmark,payload?.minute);if(s)state.campDeparture=s;}},
  bedouinStarsEvent(state,{payload}) {applyBedouinStarsEvent(state.campStars??=freshBedouinStars(),payload,{demo:IS_DEMO});},
  resetDemoBedouinStars(state) {if(IS_DEMO)state.campStars=freshBedouinStars();},
  setDemoBedouinStarsMoment(state,{payload}) {if(IS_DEMO){const s=bedouinStarsDemoMoment(payload?.id,payload?.route,payload?.minute);if(s)state.campStars=s;}},
  bedouinStoriesEvent(state,{payload}) {
    const s=state.campStories??=freshBedouinStories();
    if(applyBedouinStoriesEvent(s,payload,{demo:IS_DEMO})&&IS_DEMO&&s.variant&&(!state.campWeavers?.reported||!state.campWeavers.work?.reported||state.campWeavers.work.output!=='displayed'))state.campWeavers=bedouinWeaversDemoMoment('remembered',s.variant,payload.minute);
  },
  resetDemoBedouinStories(state) {if(IS_DEMO)state.campStories=freshBedouinStories();},
  setDemoBedouinStoriesMoment(state,{payload}) {
    if(!IS_DEMO)return;
    const prior=state.campWeavers,variant=prior?.reported&&prior.work?.reported&&prior.work.output==='displayed'?prior.work.design:payload?.variant;
    const s=bedouinStoriesDemoMoment(payload?.id,variant,payload?.minute);if(!s)return;
    if(!prior?.reported||!prior.work?.reported||prior.work.output!=='displayed')state.campWeavers=bedouinWeaversDemoMoment('remembered',variant,payload.minute);
    state.campStories=s;
  },
  bedouinWeaversEvent(state,{payload}) {applyBedouinWeaversEvent(state.campWeavers??=freshBedouinWeavers(),payload,IS_DEMO);},
  resetDemoBedouinWeavers(state) {if(IS_DEMO)state.campWeavers=freshBedouinWeavers();},
  setDemoBedouinWeaversMoment(state,{payload}) {if(IS_DEMO){const s=bedouinWeaversDemoMoment(payload?.id,payload?.variant,payload?.minute);if(s)state.campWeavers=s;}},
  bedouinHerdsEvent(state,{payload}) {applyBedouinHerdsEvent(state.campHerds??=freshBedouinHerds(),payload,IS_DEMO);},
  resetDemoBedouinHerds(state) {if(IS_DEMO)state.campHerds=freshBedouinHerds();},
  setDemoBedouinHerdsMoment(state,{payload}) {if(IS_DEMO){const s=bedouinHerdsDemoMoment(payload?.id,payload?.variant,payload?.minute);if(s)state.campHerds=s;}},
  bedouinWelcomeEvent(state,{payload}) {applyBedouinWelcomeEvent(state.campWelcome??=freshBedouinWelcome(),payload,IS_DEMO);},
  resetDemoBedouinWelcome(state) {if(IS_DEMO)state.campWelcome=freshBedouinWelcome();},
  setDemoBedouinWelcomeMoment(state,{payload}) {if(IS_DEMO){const s=bedouinWelcomeDemoMoment(payload?.id,payload?.variant,payload?.minute);if(s)state.campWelcome=s;}},
  harvestEvent(state,{payload}) {applyHarvestEvent(state.harvest??=freshHarvest(),payload,IS_DEMO);},
  resetDemoHarvest(state) {if(IS_DEMO)state.harvest=freshHarvest();},
  farmWorkshopsEvent(state,{payload}) {applyFarmWorkshopsEvent(state.farmWorkshops??=freshFarmWorkshops(),payload,IS_DEMO);},
  resetDemoFarmWorkshops(state) {if(IS_DEMO)state.farmWorkshops=freshFarmWorkshops();},
  animalCareEvent(state,{payload}) {applyAnimalCareEvent(state.animalCare??=freshAnimalCare(),payload,IS_DEMO);},
  resetDemoAnimalCare(state) {if(IS_DEMO)state.animalCare=freshAnimalCare();},
  orchardEvent(state,{payload}) {applyOrchardEvent(state.orchard??=freshOrchard(),payload,IS_DEMO);},
  resetDemoOrchard(state) {if(IS_DEMO)state.orchard=freshOrchard();},
  canalEvent(state,{payload}) {applyCanalEvent(state.water??=freshCanal(),payload,IS_DEMO);},
  resetDemoCanal(state) {if(IS_DEMO)state.water=freshCanal();},
  farmVillageEvent(state,{payload}) {applyFarmVillageEvent(state.farmVillage??=freshFarmVillage(),payload,IS_DEMO);},
  resetDemoFarmVillage(state) {if(IS_DEMO){state.farmVillage=freshFarmVillage();state.campaign.arrivals=state.campaign.arrivals.filter(w=>w!=='farmland');}},
  councilEvent(state,{payload}) {applyCouncilEvent(state.council??=freshCouncil(),payload,IS_DEMO);},
  resetDemoCouncil(state) {if(IS_DEMO)state.council=freshCouncil();},
  eveningEvent(state,{payload}) {applyEveningEvent(state.evening??=freshEvening(),payload,IS_DEMO);},
  resetDemoEvening(state) {if(IS_DEMO)state.evening=freshEvening();},
  exchangeEvent(state,{payload}) {applyExchangeEvent(state.exchange??=freshExchange(),payload,IS_DEMO);},
  resetDemoExchange(state) {if(IS_DEMO)state.exchange=freshExchange();},
  makerEvent(state,{payload}) {applyMakerEvent(state.makers??=freshMakers(),payload,IS_DEMO);},
  resetDemoMakers(state) {if(IS_DEMO)state.makers=freshMakers();},
  provisionEvent(state,{payload}) {applyProvisionEvent(state.provisions??=freshProvisions(),payload,IS_DEMO);},
  resetDemoProvisions(state) {if(IS_DEMO)state.provisions=freshProvisions();},
  marketArrivalEvent(state,{payload}) {applyMarketArrivalEvent(state.marketArrival??=freshMarketArrival(),payload,IS_DEMO);},
  resetDemoMarketArrival(state) {if(IS_DEMO){state.marketArrival=freshMarketArrival();state.campaign.arrivals=state.campaign.arrivals.filter(w=>w!=='desert_marketplace');}},
  archivesEvent(state,{payload}) {applyArchivesEvent(state.archives??=freshArchives(),payload,IS_DEMO);},
  resetDemoArchives(state) {if(IS_DEMO)state.archives=freshArchives();},
  resetDemoMarketScholar(state) {if(IS_DEMO){const c=state.campaign??=freshCampaignJourney();c.met=c.met.filter(w=>w!=='desert_marketplace');c.pages=c.pages.filter(w=>w!=='desert_marketplace');}},
  resetDemoLibraryScholar(state) {if(IS_DEMO){const c=state.campaign??=freshCampaignJourney();c.met=c.met.filter(w=>w!=='ancient_library');c.pages=c.pages.filter(w=>w!=='ancient_library');}},
  observatoryEvent(state,{payload}) {applyObservatoryEvent(state.observatory??=freshObservatory(),payload,IS_DEMO);},
  resetDemoObservatory(state) {if(IS_DEMO)state.observatory=freshObservatory();},
  scriptEvent(state,{payload}) {applyScriptEvent(state.scriptSchool??=freshScriptSchool(),payload,IS_DEMO);},
  resetDemoScriptSchool(state) {if(IS_DEMO)state.scriptSchool=freshScriptSchool();},
  catalogueEvent(state,{payload}) {applyCatalogueEvent(state.catalogue??=freshCatalogue(),payload,IS_DEMO);},
  resetDemoCatalogue(state) {if(IS_DEMO)state.catalogue=freshCatalogue();},
  bindersEvent(state,{payload}) {applyBindersEvent(state.binders??=freshBinders(),payload,IS_DEMO);},
  resetDemoBinders(state) {if(IS_DEMO)state.binders=freshBinders();},
  libraryEvent(state,{payload}) {applyLibraryEvent(state.libraryEntrance??=freshLibraryEntrance(),payload,IS_DEMO);},
  resetDemoLibraryEntrance(state) {if(IS_DEMO)state.libraryEntrance=freshLibraryEntrance();},
  campaignEvent(state,{payload}) {applyCampaignEvent(state.campaign??=freshCampaignJourney(),payload);},
  resetDemoBedouinScholar(state) {if(IS_DEMO){const c=state.campaign??=freshCampaignJourney();c.met=c.met.filter(w=>w!=='bedouin_camp');c.pages=c.pages.filter(w=>w!=='bedouin_camp');}},
  resetDemoFarmlandScholar(state) {if(IS_DEMO){const c=state.campaign??=freshCampaignJourney();c.met=c.met.filter(w=>w!=='farmland');c.pages=c.pages.filter(w=>w!=='farmland');}},
  resetDemoFirstScholar(state) {if(IS_DEMO){const c=state.campaign??=freshCampaignJourney();c.met=c.met.filter(w=>w!=='oasis_village');c.pages=c.pages.filter(w=>w!=='oasis_village');c.arrivals=[];}},
  departureEvent(state,{payload}) {applyDepartureEvent((state.caravan??=freshCaravan()).departure??=freshDeparture(),payload,IS_DEMO);},
  resetDemoDeparture(state) {if(IS_DEMO)(state.caravan??=freshCaravan()).departure=freshDeparture();},
  caravanEvent(state,{payload}) {applyCaravanEvent(state.caravan??=freshCaravan(),payload,IS_DEMO);},
  resetDemoCaravan(state) {if(IS_DEMO)state.caravan=freshCaravan();},
  townRecordEvent(state,{payload}) { const s=state.scholars??=freshScholars();applyRecordEvent(s.townRecords??=freshTownRecords(),payload,IS_DEMO); },
  introduceScholars(state) { const s=state.scholars??=freshScholars();s.introduced=true;if(s.stage==='idle')s.stage='checking'; },
  supportCatalogue(state,{payload}) { const s=state.scholars??=freshScholars();if(s.stage==='checking'&&CATALOGUE_LABELS.some((l) => l.id===payload)&&!s.supported.includes(payload))s.supported.push(payload); },
  answerCatalogue(state,{payload}) {
    if(IS_DEMO)return;const s=state.scholars??=freshScholars(),{label,selected,mode,token,at}=payload||{},spec=CATALOGUE_LABELS.find((l) => l.id===label);
    if(s.stage!=='checking'||!spec||s.labels.includes(label)||!CATALOGUE_WORDS.includes(selected)||!['selected','written'].includes(mode)||typeof token!=='string'||!token||!Number.isFinite(at)||at<=0||s.attempts.some((a) => a.token===token))return;
    const correct=selected===spec.word,supported=mode==='selected'||s.supported.includes(label);
    s.attempts=[...s.attempts,{label,selected,mode,supported,correct,token,at,task:'familiar-word-on-an-object-cued-catalogue'}].slice(-24);
    if(correct){s.labels.push(label);if(s.labels.length===3)s.stage='ready';}else if(!s.supported.includes(label))s.supported.push(label);
  },
  reportCatalogue(state) { const s=state.scholars??=freshScholars();if(s.stage==='ready')s.stage='reported'; },
  visitScholarsQuran(state,{payload}) { const s=state.scholars??=freshScholars();if(['maa','nakhla','bayt'].includes(payload)&&!s.quranPages.includes(payload))s.quranPages.push(payload); },
  skipDemoCatalogue(state) { if(IS_DEMO){const s=state.scholars??=freshScholars();s.introduced=true;if(s.stage!=='reported'){s.stage='ready';s.labels=CATALOGUE_LABELS.map((l) => l.id);}} },
  resetDemoScholars(state) { if(IS_DEMO)state.scholars=freshScholars(); },
  introduceSouk(state) { soukOf(state).introduced=true; },
  beginSoukShop(state) { const s=soukOf(state); if(s.phase==='idle')s.phase='shopping'; },
  hearSoukTurn(state,{payload}) { if(IS_DEMO)return;const s=soukOf(state);if(s.talkIndex===payload && ['shopping','paid'].includes(s.phase))s.heard=true; },
  hearSoukModel(state,{payload}) { if(IS_DEMO)return;const s=soukOf(state);if(SOUK_TALK[s.talkIndex]?.choices.includes(payload)&&!s.models.includes(payload))s.models.push(payload);s.supported=true; },
  supportSoukTurn(state) { soukOf(state).supported=true; },
  hearSoukCraft(state) { if(!IS_DEMO)soukOf(state).craftHeard=true; },
  answerSouk(state,{payload}) {
    if(IS_DEMO)return;const s=soukOf(state),{kind,index,selected,mode,token,at,minute,captioned}=payload||{},spec=soukSpec(kind,index);
    if(!spec||!Number.isInteger(index)||index<0||!spec.choices.includes(selected)||!['written','selected'].includes(mode)||mode==='written'&&(!spec.writing||selected!==spec.answer)||typeof token!=='string'||!token||!Number.isFinite(at)||at<=0||s.attempts.some((a) => a.token===token))return;
    if(kind==='talk'&&(!['shopping','paid'].includes(s.phase)||s.talkIndex!==index||!s.heard||mode==='selected'&&s.models.length!==2)||kind==='key'&&s.key||kind==='weave'&&(!s.key||s.weave!==index||index>=3)||kind==='bake'&&(s.bake!=='idle'||!Number.isFinite(minute)||minute<0)||kind!=='talk'&&!s.craftHeard)return;
    const correct=selected===spec.answer,supported=mode==='selected'||Boolean(captioned)||s.supported;
    s.attempts=[...s.attempts,{kind,index,selected,correct,mode,supported,token,at,task:mode==='written'?'constrained-context-writing':'modelled-souk-context'}].slice(-48);
    if(!correct){s.supported=true;return;}
    if(kind==='talk') { if(spec.repeat)s.repetitions=Math.min(20,s.repetitions+1); if(index===4){s.coins=2;s.phase='paid';}s.talkIndex++;s.heard=false;s.models=[];s.supported=false;if(s.talkIndex===6)s.phase='carrying'; }
    if(kind==='key')s.key=true;
    if(kind==='weave')s.weave++;
    if(kind==='bake'){s.bake='baking';s.bakeReadyAt=minute+5;}
    if(kind!=='talk'){s.craftHeard=false;s.supported=false;}
  },
  finishSoukBake(state,{payload}) { const s=soukOf(state);if(s.bake==='baking'&&Number.isFinite(payload)&&payload>=s.bakeReadyAt)s.bake='ready'; },
  placeSoukMeal(state,{payload}) { const s=soukOf(state);if(payload==='honey'&&s.phase==='carrying'){s.honeyPlaced=true;s.phase='placed';}if(payload==='cloth'&&s.weave===3)s.clothPlaced=true;if(payload==='bread'&&s.bake==='ready'){s.breadPlaced=true;s.bake='placed';}s.complete=s.honeyPlaced&&s.clothPlaced&&s.breadPlaced; },
  skipDemoSouk(state,{payload}) { if(!IS_DEMO)return;const s=soukOf(state);if(payload==='purchase'&&s.phase!=='placed'){s.phase='carrying';s.talkIndex=6;s.models=[];s.heard=false;s.coins=2;}if(payload==='key')s.key=true;if(payload==='weave'){s.key=true;s.weave=3;}if(payload==='bake'&&s.bake!=='placed'){s.bake='ready';s.bakeReadyAt=0;} },
  resetDemoSouk(state) { if(IS_DEMO)state.souk=freshSouk(); },
  beginMarket(state) {
    const m=marketOf(state);
    if(m.stage==='idle')m.stage='checking';
    else if(m.stage==='reported')soukOf(state).market={...freshMarket(),round:(m.round+1)%3,stage:'checking',reports:m.reports,attempts:m.attempts};
  },
  hearMarket(state,{payload}) { if(IS_DEMO)return;const m=marketOf(state);if(m.stage==='checking'&&MARKET_GOODS.includes(payload)&&!m.confirmed.includes(payload)&&!m.heard.includes(payload))m.heard.push(payload); },
  supportMarket(state,{payload}) { const m=marketOf(state);if(m.stage==='checking'&&MARKET_GOODS.includes(payload)&&!m.supported.includes(payload))m.supported.push(payload); },
  repeatMarket(state,{payload}) { if(IS_DEMO)return;const m=marketOf(state);if(m.stage!=='checking'||!MARKET_GOODS.includes(payload)||!m.heard.includes(payload)||m.confirmed.includes(payload))return;m.repetitions[payload]=Math.min(20,m.repetitions[payload]+1);if(!m.supported.includes(payload))m.supported.push(payload); },
  answerMarket(state,{payload}) {
    if(IS_DEMO)return;const m=marketOf(state),{good,selected,mode,token,at}=payload||{};
    if(m.stage!=='checking'||!MARKET_GOODS.includes(good)||m.confirmed.includes(good)||!m.heard.includes(good)||!MARKET_PRICES.includes(selected)||!['selected','written'].includes(mode)||typeof token!=='string'||!token||!Number.isFinite(at)||at<=0||m.attempts.some((a) => a.token===token))return;
    const correct=selected===marketPrice(m,good),supported=mode==='selected'||m.supported.includes(good);
    m.attempts=[...m.attempts,{good,round:m.round,selected,correct,mode,supported,token,at,task:'familiar-price-frame-in-a-new-goods-context'}].slice(-36);
    if(correct){m.confirmed.push(good);if(m.confirmed.length===3)m.stage='ready';}
    else if(!m.supported.includes(good))m.supported.push(good);
  },
  reportMarket(state) { const m=marketOf(state);if(m.stage==='ready'){m.stage='reported';m.reports=Math.min(100,m.reports+1);} },
  skipDemoMarket(state) { if(!IS_DEMO)return;const m=marketOf(state);if(m.stage!=='reported'){m.stage='ready';m.heard=[...MARKET_GOODS];m.confirmed=[...MARKET_GOODS];} },
  beginSpringRoute(state) { const r = routeOf(state); if (r.phase === 'idle') r.phase = 'talking'; },
  hearSpringRoute(state, { payload }) { if (IS_DEMO) return; const r = routeOf(state); if (r.phase === 'talking' && r.talkIndex === payload) r.heard = true; if (r.phase === 'opened' && payload === 'report') r.reportHeard = true; },
  hearSpringReply(state, { payload }) { if (IS_DEMO) return; const r = routeOf(state); if (r.phase === 'talking' && SPRING_ROUTE_TALK[r.talkIndex]?.choices.includes(payload) && !r.repliesHeard.includes(payload)) r.repliesHeard.push(payload); },
  supportSpringRoute(state) { routeOf(state).supported = true; },
  surveySpringOutlet(state, { payload }) { if (IS_DEMO) return; const r = routeOf(state); if (r.phase === 'searching' && SPRING_OUTLETS.some((o) => o.id === payload) && !r.surveyed.includes(payload)) r.surveyed.push(payload); },
  answerSpringRoute(state, { payload }) {
    if (IS_DEMO) return; const r = routeOf(state), { kind, id, selected, token, at } = payload || {}, spec = routeAnswer(kind,id);
    if (!spec || !spec.choices.includes(selected) || typeof token !== 'string' || !token || !Number.isFinite(at) || at <= 0 || r.attempts.some((a) => a.token === token)) return;
    if (kind === 'talk' && (r.phase !== 'talking' || String(r.talkIndex) !== id || !r.heard || r.repliesHeard.length !== 2) || kind === 'outlet' && (r.phase !== 'searching' || r.surveyed.length !== 3) || kind === 'report' && (r.phase !== 'opened' || !r.reportHeard)) return;
    const correct = selected === spec.answer;
    r.attempts = [...r.attempts, { kind, id, selected, correct, token, at, supported: true, task: 'modelled-spring-context' }].slice(-24);
    if (!correct) { r.supported = true; return; }
    if (kind === 'talk') { if (spec.repeat) r.repetitions = Math.min(20,r.repetitions + 1); r.talkIndex++; r.heard = false; r.repliesHeard = []; r.supported = false; if (r.talkIndex === 4) r.phase = 'searching'; }
    if (kind === 'outlet') { r.phase = 'opened'; r.openedAt = at; }
    if (kind === 'report') r.phase = 'returned';
  },
  recordSpringReply(state, { payload }) { if (!IS_DEMO && ['springRouteHelp','springRouteWhere','springRouteRepeat'].includes(payload?.id) && Number.isFinite(payload.at) && payload.at > 0) routeOf(state).recorded[payload.id] = payload.at; },
  skipDemoSpringRoute(state, { payload }) {
    if (!IS_DEMO) return; const r = routeOf(state);
    if (payload === 'talk' && ['idle','talking'].includes(r.phase)) { r.phase = 'searching'; r.talkIndex = 4; r.heard = false; r.repliesHeard = []; }
    if (payload?.startsWith('survey:')) { const id = payload.slice(7); if (SPRING_OUTLETS.some((o) => o.id === id) && !r.surveyed.includes(id)) r.surveyed.push(id); }
    if (payload === 'open' && !['opened','returned'].includes(r.phase)) { r.phase = 'opened'; r.openedAt = Date.now(); }
    if (payload === 'report' && r.phase === 'opened') r.phase = 'returned';
  },
  requestSpringSupply(state) { const s = springOf(state); if (s.supply === 'idle') s.supply = 'requested'; },
  hearSpringRequest(state) { const s = springOf(state); if (s.supply === 'requested') s.requestHeard = true; },
  supportSpringRequest(state) { springOf(state).supported = true; },
  chooseSpringSupply(state, { payload }) {
    const s = springOf(state);
    if (IS_DEMO || s.supply !== 'requested' || !s.requestHeard || !['maa','nabta'].includes(payload?.selected) || typeof payload.token !== 'string' || !payload.token || typeof payload.supported !== 'boolean' || !Number.isFinite(payload.at) || payload.at <= 0 || s.attempts.some((a) => a.token === payload.token)) return;
    const correct = payload.selected === 'maa';
    s.attempts = [...s.attempts, { token: payload.token, selected: payload.selected, correct, supported: s.supported || payload.supported, at: payload.at, task: 'heard-request-with-world-cues' }].slice(-24);
    if (correct) s.supply = 'carrying'; else s.supported = true;
  },
  deliverSpringSupply(state) { const s = springOf(state); if (s.supply === 'carrying') s.supply = 'delivered'; },
  discoverSpringPlace(state, { payload }) { const s = springOf(state); if (['ledge','cave'].includes(payload) && !s.discoveries.includes(payload)) s.discoveries.push(payload); },
  visitSpringEcho(state) { springOf(state).echoVisited = true; },
  recordSpringEcho(state, { payload }) { if (!IS_DEMO && SPRING_ECHO_WORDS.includes(payload?.id) && Number.isFinite(payload.at) && payload.at > 0) springOf(state).recorded[payload.id] = payload.at; },
  skipDemoSpring(state, { payload }) {
    if (!IS_DEMO) return; const s = springOf(state);
    if (payload === 'request' && s.supply === 'idle') s.supply = 'requested';
    if (payload === 'collect' && s.supply !== 'delivered') s.supply = 'carrying';
    if (payload === 'deliver') s.supply = 'delivered';
    if (payload === 'echo') s.echoVisited = true;
    if (['ledge','cave'].includes(payload) && !s.discoveries.includes(payload)) s.discoveries.push(payload);
  },
  resetDemoSpring(state) { if (IS_DEMO) state.spring = freshSpring(); },
  introduceRoadRun(state) { state.road.introduced = true; },
  landRoadStep(state, { payload }) {
    if (payload?.map !== 'northroad') return;
    if (payload.running && state.road.introduced && payload.kind === 'step') state.road.runSteps = Math.min(6, state.road.runSteps + 1);
    if (payload.kind === 'jump') state.road.ledgeCrossed = true;
  },
  findRoadStraw(state) { state.road.strawFound = true; },
  skipDemoRoad(state, { payload }) {
    if (!IS_DEMO) return;
    if (payload === 'run') { state.road.introduced = true; state.road.runSteps = 6; }
    if (payload === 'ledge') state.road.ledgeCrossed = true;
    if (payload === 'straw') state.road.strawFound = true;
  },
  resetDemoRoad(state) { if (IS_DEMO) state.road = freshOasisJourney().road; },
  requestGroveRing(state) { state.groves ??= freshGroves(); state.groves.request = true; },
  takeGroveRing(state) { state.groves ??= freshGroves(); if (state.groves.ring === 'missing') state.groves.ring = 'carried'; },
  returnGroveRing(state) { state.groves ??= freshGroves(); if (state.groves.ring === 'carried') state.groves.ring = 'returned'; },
  seeGroveSeedling(state) { state.groves ??= freshGroves(); state.groves.seedlingSeen = true; },
  waterGroveRows(state) { state.groves ??= freshGroves(); state.groves.watered = true; },
  beginGroveCount(state, { payload }) {
    state.groves ??= freshGroves(); const h = state.groves.harvest;
    if (!state.groves.watered || !IS_DEMO && readingOf(state).talkStage !== 4 || h.order.length || !Array.isArray(payload) || payload.length !== 10 || new Set(payload).size !== 10 || payload.some((n) => !Number.isInteger(n) || n < 1 || n > 10)) return;
    h.order = payload;
  },
  hearGroveCount(state, { payload }) { const h = state.groves?.harvest; if (h && h.order[h.index] === payload) h.heard = true; },
  supportGroveCount(state) { if (state.groves?.harvest) state.groves.harvest.supported = true; },
  fillGroveBasket(state, { payload }) {
    const h = state.groves?.harvest; if (!h?.heard || ![1, -1].includes(payload) || h.index === 10) return;
    h.filled = Math.max(0, Math.min(10, h.filled + payload));
  },
  checkGroveBasket(state, { payload }) {
    const g = state.groves, h = g?.harvest;
    if (IS_DEMO || !h?.heard || !h.order[h.index] || typeof payload?.token !== 'string' || !Number.isFinite(payload.at) || g.attempts.some((a) => a.token === payload.token)) return;
    const correct = h.filled === h.order[h.index];
    g.attempts = [...g.attempts, { token: payload.token, at: payload.at, target: h.order[h.index], selected: h.filled, correct, supported: h.supported, task: 'heard-quantity-with-world-cues' }].slice(-40);
    if (correct) { h.index++; h.heard = false; h.supported = false; h.filled = 0; }
    else h.supported = true;
  },
  takeGroveBasket(state) { const h = state.groves?.harvest; if (h?.index === 10 && !h.delivered) h.carried = true; },
  deliverGroveBasket(state) { const h = state.groves?.harvest; if (h?.carried && !h.delivered) { h.carried = false; h.delivered = true; } },
  skipDemoGroves(state, { payload }) {
    if (!IS_DEMO) return; state.groves ??= freshGroves(); const g = state.groves;
    if (payload === 'seedling') g.seedlingSeen = true;
    if (payload === 'water') g.watered = true;
    if (payload === 'ring' && g.ring === 'missing') g.ring = 'carried';
    if (payload === 'count' && !g.harvest.delivered) g.harvest = { order: [1,2,3,4,5,6,7,8,9,10], index: 10, heard: false, supported: false, filled: 0, carried: true, delivered: false };
    if (payload === 'delivery') { g.harvest = { order: [1,2,3,4,5,6,7,8,9,10], index: 10, heard: false, supported: false, filled: 0, carried: false, delivered: true }; }
  },
  resetDemoGroves(state) { if (IS_DEMO) state.groves = freshGroves(); },
  hearGroveArticle(state, { payload }) {
    if (IS_DEMO) return; const r = readingOf(state);
    if (GROVE_ARTICLES[r.articleIndex]?.id === payload?.id && ['noun','definite'].includes(payload.form) && !r.articleHeard.includes(payload.form)) r.articleHeard.push(payload.form);
  },
  hearGroveTalk(state, { payload }) { if (!IS_DEMO) { const r = readingOf(state); if (r.talkStage < 4 && r.talkStage === payload) r.talkHeard = true; } },
  supportGroveStudy(state, { payload }) { if (!IS_DEMO) { const r = readingOf(state); if (payload === 'article') r.articleSupported = true; if (payload === 'talk') r.talkSupported = true; } },
  answerGroveStudy(state, { payload }) {
    if (IS_DEMO) return; const r = readingOf(state), { kind, id, selected, token, at, supported } = payload || {}, spec = groveStudySpec(kind, id);
    if (!spec || !spec.choices.includes(selected) || typeof token !== 'string' || !Number.isFinite(at) || typeof supported !== 'boolean' || r.attempts.some((a) => a.token === token)) return;
    if (kind === 'article' && (GROVE_ARTICLES[r.articleIndex]?.id !== id || r.articleHeard.length !== 2) || kind === 'talk' && (String(r.talkStage) !== id || !r.talkHeard) || kind === 'label' && r.labels.includes(id)) return;
    const correct = spec.answer === selected;
    r.attempts = [...r.attempts, { kind, id, selected, correct, supported: kind === 'article' || supported, token, at, task: spec.task }].slice(-24);
    if (kind === 'article') { if (correct) { r.articleIndex++; r.articleHeard = []; r.articleSupported = false; } else r.articleSupported = true; }
    if (kind === 'talk') { if (correct) { r.talkStage++; r.talkHeard = false; r.talkSupported = false; } else r.talkSupported = true; }
    if (kind === 'label' && correct) r.labels.push(id);
  },
  repeatGroveQuantity(state, { payload }) { const r = readingOf(state), h = state.groves.harvest; if (!IS_DEMO && h.order[h.index] === payload && h.heard) { r.repetitions = Math.min(20, r.repetitions + 1); h.supported = true; } },
  recordGroveReply(state, { payload }) { if (!IS_DEMO && ['yes','whatDo','repeat'].includes(payload?.id) && Number.isFinite(payload.at)) readingOf(state).recorded[payload.id] = payload.at; },
  skipDemoGroveStudy(state, { payload }) {
    if (!IS_DEMO) return; const r = readingOf(state);
    if (payload === 'article') { r.articleIndex = 3; r.articleHeard = []; r.articleSupported = false; }
    if (payload === 'talk') { r.talkStage = 4; r.talkHeard = false; r.talkSupported = false; }
    if (GROVE_LABELS.includes(payload) && !r.labels.includes(payload)) r.labels.push(payload);
  },
} });
export const { introduceRoadRun, landRoadStep, findRoadStraw, skipDemoRoad, resetDemoRoad } = slice.actions;
export default slice.reducer;
export const { requestGroveRing, takeGroveRing, returnGroveRing, seeGroveSeedling, waterGroveRows, beginGroveCount, hearGroveCount, supportGroveCount, fillGroveBasket, checkGroveBasket, takeGroveBasket, deliverGroveBasket, skipDemoGroves, resetDemoGroves } = slice.actions;
export const { hearGroveArticle, hearGroveTalk, supportGroveStudy, answerGroveStudy, repeatGroveQuantity, recordGroveReply, skipDemoGroveStudy } = slice.actions;
export const checkGroveStudy = (payload) => (dispatch, getState) => {
  if (IS_DEMO) return; const opening = getState().opening;
  if (payload.kind === 'label' && !groveReadingReady(opening, GROVE_LABELS) || payload.kind === 'article' && !groveReadingReady(opening, GROVE_ARTICLES.map((item) => item.id), 'ال')) return;
  dispatch(answerGroveStudy(payload));
};
export const waterGroves = () => (dispatch, getState) => {
  const state = getState(), map = IS_DEMO ? state.demo.opening?.map : state.opening.map;
  if (map === 'datefarm' && state.oasisLife.town?.channelRepaired) dispatch(waterGroveRows());
};

export const { requestSpringSupply, hearSpringRequest, supportSpringRequest, chooseSpringSupply, deliverSpringSupply, discoverSpringPlace, visitSpringEcho, recordSpringEcho, skipDemoSpring, resetDemoSpring } = slice.actions;
export const selectSpringSupply = (payload) => (dispatch, getState) => {
  if (!IS_DEMO && getState().opening.words.maa?.taughtAt && getState().opening.map === 'reedbanks') dispatch(chooseSpringSupply({ ...payload, supported: getState().opening.profile !== 'beginner' || Boolean(getState().oasisJourney.spring?.supported) }));
};

export const { beginSpringRoute, hearSpringRoute, hearSpringReply, supportSpringRoute, surveySpringOutlet, answerSpringRoute, recordSpringReply, skipDemoSpringRoute } = slice.actions;
export const observeSpringOutlet = (id) => (dispatch,getState) => {
  const s = getState(), outlet = SPRING_OUTLETS.find((o) => o.id === id);
  if (!IS_DEMO && outlet?.map === s.opening.map && springRouteReady(s.opening)) dispatch(surveySpringOutlet(id));
};
export const checkSpringRoute = (payload) => (dispatch,getState) => {
  if (IS_DEMO) return; const s = getState();
  if (payload.kind === 'talk' && s.opening.map !== 'springpool' || payload.kind === 'report' && (s.opening.map !== 'springpool' || !s.opening.words[payload.selected]?.taughtAt) || payload.kind === 'outlet' && (!springRouteReady(s.opening) || SPRING_OUTLETS.find((o) => o.id === payload.selected)?.map !== s.opening.map)) return;
  dispatch(answerSpringRoute(payload));
};

export const { introduceSouk, beginSoukShop, hearSoukTurn, hearSoukModel, supportSoukTurn, hearSoukCraft, answerSouk, finishSoukBake, placeSoukMeal, skipDemoSouk, resetDemoSouk }=slice.actions;
export const checkSouk=(payload) => (dispatch,getState) => {
  if(IS_DEMO)return;const state=getState(),map=state.opening.map;
  if(!soukOpen(state.opening.facts))return;
  if(payload.kind==='talk'&&(map!=='producelane'||!soukReady(state.opening))||payload.kind==='key'&&(map!=='smithworkshop'||!soukReady(state.opening,['miftah','sabun']))||payload.kind==='weave'&&(map!=='weaverworkshop'||!soukReady(state.opening,['color_red','color_blue','khayt','qumash']))||payload.kind==='bake'&&(map!=='soukbakery'||!soukReady(state.opening,['daqiq','sabun'])))return;
  // Raw input is discarded here and never reaches Redux/persistence.
  const {text,...safe}=payload;if(payload.mode==='written'){const selected=writtenSoukReply(text,payload.index);if(!selected)return;safe.selected=selected;}
  dispatch(answerSouk({...safe,minute:state.time.totalGameMinutes}));
};
export const collectSoukMeal=(id) => (dispatch,getState) => {
  const state=getState(),map=IS_DEMO?state.demo.opening?.map:state.opening.map;
  if(map==='soukyard'){dispatch(finishSoukBake(state.time.totalGameMinutes));dispatch(placeSoukMeal(id));}
};
export const {hearMarket,supportMarket,repeatMarket,skipDemoMarket}=slice.actions;
export const startSoukMarket=() => (dispatch,getState) => {
  const s=getState(),map=IS_DEMO?s.demo.opening?.map:s.opening.map;
  if(map==='spiceshop'&&(IS_DEMO||soukOpen(s.opening.facts)&&s.oasisJourney.souk?.complete))dispatch(slice.actions.beginMarket());
};
export const checkSoukMarket=(payload) => (dispatch,getState) => {
  if(IS_DEMO)return;const s=getState();
  if(s.opening.map!=='spiceshop'||!soukOpen(s.opening.facts)||!s.oasisJourney.souk?.complete||!marketReady(s.opening))return;
  // Whitelist the action itself as well as the record. Never dispatch a raw written reply.
  const selected=payload.mode==='written'?writtenMarketReply(payload.text):payload.selected;
  if(selected===null)return;
  dispatch(slice.actions.answerMarket({good:payload.good,selected,mode:payload.mode,token:payload.token,at:payload.at}));
};
export const reportSoukMarket=() => (dispatch,getState) => {
  const s=getState(),map=IS_DEMO?s.demo.opening?.map:s.opening.map;
  if(map==='souksquare'&&(IS_DEMO||soukOpen(s.opening.facts)&&s.oasisJourney.souk?.complete))dispatch(slice.actions.reportMarket());
};

export const {supportCatalogue,skipDemoCatalogue,resetDemoScholars}=slice.actions;
export const beginScholarsCatalogue=() => (dispatch,getState) => {
  const s=getState();if((IS_DEMO?s.demo.opening:s.opening).map==='ibrahimlibrary'&&(IS_DEMO||s.opening.facts.soukPassed))dispatch(slice.actions.introduceScholars());
};
export const checkScholarsCatalogue=(payload) => (dispatch,getState) => {
  const s=getState();if(IS_DEMO||s.opening.map!=='ibrahimlibrary'||!scholarsReady(s.opening))return;
  const selected=payload.mode==='written'?writtenCatalogue(payload.text):payload.selected;
  if(selected)dispatch(slice.actions.answerCatalogue({label:payload.label,selected,mode:payload.mode,token:payload.token,at:payload.at}));
};
export const reportScholarsCatalogue=() => (dispatch,getState) => {
  const s=getState();if((IS_DEMO?s.demo.opening:s.opening).map==='ibrahimlibrary'&&(IS_DEMO||s.opening.facts.soukPassed))dispatch(slice.actions.reportCatalogue());
};
export const openScholarsQuran=(id) => (dispatch,getState) => {
  const s=getState();if((IS_DEMO?s.demo.opening:s.opening).map==='ibrahimlibrary'&&(IS_DEMO||s.opening.facts.soukPassed&&s.opening.words[id]?.taughtAt))dispatch(slice.actions.visitScholarsQuran(id));
};
export const townRecordsCommand=(event) => (dispatch,getState) => {
  const s=getState(),o=IS_DEMO?s.demo.opening:s.opening,map=o.map;
  if(event.type==='skip'){if(IS_DEMO)dispatch(slice.actions.townRecordEvent({type:'skip',id:event.id}));return;}
  if(!IS_DEMO&&!o.facts.soukPassed)return;
  if(['start','hear','model','help','replay'].includes(event.type)){
    if(map!=='kuttab'||!IS_DEMO&&!taughtRecordWords(o,RECORD_TALK_WORDS))return;
    dispatch(slice.actions.townRecordEvent({type:event.type,id:event.id}));
  }
  if(event.type==='observe'){
    const spec=TOWN_RECORDS.find((r) => r.id===event.id);
    if(!spec||map!==spec.map||!IS_DEMO&&!taughtRecordWords(o,spec.words))return;
    dispatch(slice.actions.townRecordEvent({type:'observe',id:event.id}));
  }
  if(event.type==='record-help'&&map==='writingroom')dispatch(slice.actions.townRecordEvent({type:'record-help',id:event.id}));
  if(event.type==='report'&&map==='ibrahimlibrary')dispatch(slice.actions.townRecordEvent({type:'report'}));
};
export const answerTownRecords=(payload) => (dispatch,getState) => {
  if(IS_DEMO)return;
  const s=getState(),o=s.opening,spec=TOWN_RECORDS.find((r) => r.id===payload.id);
  if(!o.facts.soukPassed||payload.kind==='talk'&&(o.map!=='kuttab'||!taughtRecordWords(o,RECORD_TALK_WORDS))||payload.kind==='record'&&(o.map!=='writingroom'||!spec||!taughtRecordWords(o,spec.words))||!['talk','record'].includes(payload.kind))return;
  const selected=payload.mode==='written'?writtenRecordReply(payload.kind,payload.id,payload.text,NATIVE_WORDS):payload.selected;
  if(selected)dispatch(slice.actions.townRecordEvent({type:'answer',kind:payload.kind,id:payload.id,selected,mode:payload.mode,token:payload.token,at:payload.at}));
};

export const {resetDemoCaravan}=slice.actions;
export const caravanCommand=(event)=>(dispatch,getState)=>{
  const s=getState(),o=IS_DEMO?s.demo.opening:s.opening,spec=CARAVAN_MARKERS.find(m=>m.id===event.id);
  if(event.type==='skip'){if(IS_DEMO)dispatch(slice.actions.caravanEvent({type:'skip',id:event.id}));return;}
  if(!IS_DEMO&&!o.facts.scholarsPassed)return;
  if(['start','report'].includes(event.type)&&o.map==='dunewest'){dispatch(slice.actions.caravanEvent({type:event.type}));if(!IS_DEMO&&event.type==='report'&&getState().oasisJourney.caravan?.phase==='reported')dispatch(rememberCaravanSurvey());}
  if(['hear','help'].includes(event.type)&&spec&&o.map===spec.map&&(IS_DEMO||caravanReady(o,spec.words)))dispatch(slice.actions.caravanEvent({type:event.type,id:spec.id}));
};
export const answerCaravan=(payload)=>(dispatch,getState)=>{
  if(IS_DEMO)return;const s=getState(),o=s.opening,spec=CARAVAN_MARKERS.find(m=>m.id===payload.id);
  if(!spec||o.map!==spec.map||!caravanReady(o,spec.words))return;
  const selected=payload.mode==='written'?writtenDirection(payload.text,NATIVE_WORDS):payload.selected;
  if(selected)dispatch(slice.actions.caravanEvent({type:'answer',id:spec.id,selected,mode:payload.mode,token:payload.token,at:payload.at}));
};

export const {resetDemoDeparture}=slice.actions;
export const departureCommand=(event)=>(dispatch,getState)=>{
  const s=getState(),o=IS_DEMO?s.demo.opening:s.opening,c=s.oasisJourney.caravan,d=c?.departure||freshDeparture(),trip=DEPARTURE_TRIPS[d.round];
  if(event.type==='preset'){if(IS_DEMO)dispatch(slice.actions.departureEvent({type:'preset',round:event.round}));return;}
  if(event.type==='skip'){if(IS_DEMO&&['talk','visit'].includes(event.id))dispatch(slice.actions.departureEvent({type:'skip',id:event.id}));return;}
  if(!IS_DEMO&&!departureReady(o,c))return;
  if(['start','next','hear','help','model','replay','report'].includes(event.type)&&o.map==='dunewest')dispatch(slice.actions.departureEvent({type:event.type,id:event.id,turn:event.turn}));
  if(['visit-hear','visit'].includes(event.type)&&o.map===trip.map)dispatch(slice.actions.departureEvent({type:event.type}));
};
export const answerDeparture=(payload)=>(dispatch,getState)=>{
  const s=getState(),o=IS_DEMO?s.demo.opening:s.opening,c=s.oasisJourney.caravan,d=c?.departure||freshDeparture();
  if(o.map!=='dunewest'||!IS_DEMO&&!departureReady(o,c))return;
  const selected=payload.mode==='written'?writtenDeparture(d.round,d.turn,payload.text,NATIVE_WORDS):payload.selected;
  if(selected)dispatch(slice.actions.departureEvent({type:'answer',turn:payload.turn,selected,mode:payload.mode,token:payload.token,at:payload.at}));
};

export const {resetDemoFirstScholar}=slice.actions;
export const campaignCommand=(event)=>(dispatch,getState)=>{
  const s=getState(),o=IS_DEMO?s.demo.opening:s.opening,c=s.oasisJourney.campaign||freshCampaignJourney();
  if(event?.world==='mountain_village'&&['meet','page'].includes(event.type)){const canonical=canonicalMountainScholarCommand(s,event,IS_DEMO);if(canonical){dispatch(slice.actions.campaignEvent(canonical));if(canonical.type==='meet')dispatch(slice.actions.mountainScholarEvent({type:'meet'}));}return;}
  if(event?.world==='bedouin_camp'&&['meet','page'].includes(event.type)){const canonical=canonicalBedouinScholarCommand(s,event,IS_DEMO);if(canonical)dispatch(slice.actions.campaignEvent(canonical));return;}
  if(event?.world==='farmland'&&['meet','page'].includes(event.type)){const canonical=canonicalFarmlandScholarCommand(s,event,IS_DEMO);if(canonical)dispatch(slice.actions.campaignEvent(canonical));return;}
  if(event?.type==='meet'&&event.world==='oasis_village'&&o.map==='libraryborder')dispatch(slice.actions.campaignEvent(event));
  if(event?.type==='page'&&event.world==='oasis_village'&&o.map==='libraryborder'&&(IS_DEMO||o.facts.oasisMasterPassed))dispatch(slice.actions.campaignEvent({type:'page',world:event.world}));
  if(event?.type==='meet'&&event.world==='ancient_library'&&o.map==='archivestudy')dispatch(slice.actions.campaignEvent({type:'meet',world:event.world}));
  if(event?.type==='page'&&event.world==='ancient_library'&&o.map==='archivestudy'&&(IS_DEMO||o.facts.libraryMasterPassed))dispatch(slice.actions.campaignEvent({type:'page',world:event.world}));
  if(event?.type==='meet'&&event.world==='desert_marketplace'&&o.map==='contractroom')dispatch(slice.actions.campaignEvent({type:'meet',world:event.world}));
  if(event?.type==='page'&&event.world==='desert_marketplace'&&o.map==='contractroom'&&(IS_DEMO||o.facts.marketMasterPassed))dispatch(slice.actions.campaignEvent({type:'page',world:event.world}));
  if(event?.type==='arrive'&&event.world==='farmland'&&o.map==='farmsquare'&&(IS_DEMO||o.facts.marketMasterPassed&&c.pages.includes('desert_marketplace')))dispatch(slice.actions.campaignEvent({type:'arrive',world:event.world}));
  if(event?.type==='arrive'&&event.world==='desert_marketplace'&&o.map==='marketarrival'&&(IS_DEMO||o.facts.libraryMasterPassed&&c.pages.includes('ancient_library')))dispatch(slice.actions.campaignEvent({type:'arrive',world:event.world}));
  if(event?.type==='arrive'&&event.world==='ancient_library'&&o.map==='librarycourt'&&(IS_DEMO||c.pages.includes('oasis_village')))dispatch(slice.actions.campaignEvent({type:'arrive',world:event.world}));
};

export const {resetDemoLibraryEntrance}=slice.actions;
export const libraryEntranceCommand=(event)=>(dispatch,getState)=>{
 const s=getState(),o=IS_DEMO?s.demo.opening:s.opening,e=s.oasisJourney.libraryEntrance||freshLibraryEntrance(),v=libraryVisitor(event?.id);
 if(event?.type==='start'&&o.map==='librarycourt'&&(IS_DEMO||s.oasisJourney.campaign?.arrivals.includes('ancient_library')))dispatch(slice.actions.libraryEvent(event));
 if(['hear','help','model','answer'].includes(event?.type)&&v&&o.map==='librarycourt'&&(IS_DEMO||libraryRequestsReady(o))){
  const canonical=event.type==='answer'?{type:'answer',id:v.id,selected:event.mode==='written'?writtenLibraryReply(event.text):event.selected,mode:event.mode,token:event.token,at:event.at}:event;
  dispatch(slice.actions.libraryEvent(canonical));
 }
 if(event?.type==='visit'&&v&&o.map===v.map)dispatch(slice.actions.libraryEvent(event));
 if(event?.type==='join'&&o.map==='librarywelcome'&&(IS_DEMO||JOINED_WORDS.every(w=>o.words[w.id]?.taughtAt)))dispatch(slice.actions.libraryEvent(event));
 if(event?.type==='report'&&o.map==='librarycourt')dispatch(slice.actions.libraryEvent(event));
 if(event?.type==='skip'&&IS_DEMO&&v)dispatch(slice.actions.libraryEvent(event));
 const next=getState().oasisJourney.libraryEntrance;
 if(!IS_DEMO&&next?.phase==='reported'&&next.joins.length===3)dispatch(rememberLibraryEntrance());
};

export const {resetDemoBinders}=slice.actions;
export const bindersCommand=(event)=>(dispatch,getState)=>{
 const s=getState(),o=IS_DEMO?s.demo.opening:s.opening,b=s.oasisJourney.binders||freshBinders();
 if(!event||!IS_DEMO&&!o.facts.libraryEntrancePassed)return;
 const taught=ids=>IS_DEMO||ids.every(id=>o.words[id]?.taughtAt);
 let allowed=false;
 if(['start','report','return'].includes(event.type)&&o.map==='binderyard')allowed=true;
 if(event.type==='sort'&&o.map==='paperstore')allowed=true;
 if(['dry','dry-model'].includes(event.type)&&o.map==='dryingroom'&&taught(['jaaf','mubtall']))allowed=true;
 if(['hear','help','model','replay','answer'].includes(event.type)&&o.map==='bindingworkshop'&&taught(BINDERS_TALK_WORDS))allowed=true;
 const vowel=BINDER_VOWELS.find(v=>v.id===event.id);
 if(['vowel-model','vowel'].includes(event.type)&&o.map==='paperlane'&&vowel&&taught(vowel.words))allowed=true;
 if(event.type==='bookmark'&&o.map==='binderhome'&&taught([event.word]))allowed=true;
 if(event.type==='skip'&&IS_DEMO)allowed=true;
 if(!allowed)return;
 const canonical=event.type==='answer'?{type:'answer',turn:event.turn,selected:event.mode==='written'?writtenBinderReply(b.turn,event.text,NATIVE_WORDS):event.selected,mode:event.mode,token:event.token,at:event.at}:event;
 dispatch(slice.actions.bindersEvent(canonical));
 const next=getState().oasisJourney.binders;
 if(!IS_DEMO&&next.phase==='reported'&&next.vowels.length===3)dispatch(rememberBinders());
};

export const {resetDemoCatalogue}=slice.actions;
export const catalogueCommand=event=>(dispatch,getState)=>{
 const s=getState(),o=IS_DEMO?s.demo.opening:s.opening,c=s.oasisJourney.catalogue||freshCatalogue();
 if(!event||!IS_DEMO&&!o.facts.bindersPassed)return;
 const taught=ids=>IS_DEMO||ids.every(id=>o.words[id]?.taughtAt),p=CATALOGUE_POINTING.find(p=>p.id===event.id);
 let allowed=false;
 if(event.type==='start'&&o.map==='cataloguehall')allowed=true;
 if(['hear','help','model','replay','answer','collect'].includes(event.type)&&o.map==='shelfcrossing'&&taught(CATALOGUE_TALK_WORDS))allowed=true;
 if(event.type==='copy'&&o.map==='copydesk'&&taught(['mujam','qissa','majalla','bitaqa']))allowed=true;
 if(['deliver','return'].includes(event.type)&&o.map==='quietstudy')allowed=true;
 if(['pointing-model','pointing'].includes(event.type)&&o.map==='indexroom'&&p&&taught(p.words))allowed=true;
 if(event.type==='reading'&&o.map==='cataloguerhome'&&taught([event.word]))allowed=true;
 if(event.type==='skip'&&IS_DEMO)allowed=true;
 if(!allowed)return;
 const canonical=event.type==='answer'?{type:'answer',turn:event.turn,id:event.id,selected:event.mode==='written'?writtenCatalogueReply(c,event.text,NATIVE_WORDS):event.selected,mode:event.mode,token:event.token,at:event.at}:event;
 dispatch(slice.actions.catalogueEvent(canonical));
 const next=getState().oasisJourney.catalogue;
 if(!IS_DEMO&&next.phase==='reported'&&next.pointing.length===4)dispatch(rememberCatalogue());
};

export const {resetDemoScriptSchool}=slice.actions;
export const scriptCommand=event=>(dispatch,getState)=>{
 const state=getState(),o=IS_DEMO?state.demo.opening:state.opening,s=state.oasisJourney.scriptSchool||freshScriptSchool();
 if(!event||!IS_DEMO&&!o.facts.cataloguePassed)return;
 const taught=ids=>IS_DEMO||ids.every(id=>o.words[id]?.taughtAt),r=scriptRequest(s),p=SCRIPT_AGREEMENT.find(p=>p.id===event.id),practice=SCRIPT_PRACTICE.find(p=>p.id===event.id);
 let allowed=false;
 if(event.type==='start'&&o.map==='scriptcourt')allowed=true;
 if(['hear','help','model','replay','answer'].includes(event.type)&&r&&o.map===r.map&&taught([...r.words,'wasf','shukran']))allowed=true;
 if(['assembly-model','assemble'].includes(event.type)&&o.map==='letterworkshop'&&taught(SCRIPT_REQUESTS.flatMap(r=>r.words)))allowed=true;
 if(['install','return'].includes(event.type)&&o.map===({class:'scriptclass',garden:'practicegarden'})[event.site])allowed=true;
 if(['agreement-model','agreement'].includes(event.type)&&o.map==='vowelroom'&&p&&taught(p.words))allowed=true;
 if(event.type==='practice'&&o.map==='scripthome'&&practice&&taught(practice.words))allowed=true;
 if(event.type==='skip'&&IS_DEMO)allowed=true;
 if(!allowed)return;
 const canonical=event.type==='answer'?{type:'answer',turn:event.turn,id:event.id,selected:event.mode==='written'?writtenScriptReply(s,event.text,NATIVE_WORDS):event.selected,mode:event.mode,token:event.token,at:event.at}:event;
 dispatch(slice.actions.scriptEvent(canonical));
 const next=getState().oasisJourney.scriptSchool;
 if(!IS_DEMO&&next.phase==='reported'&&next.agreement.length===4)dispatch(rememberScriptSchool());
};

export const {resetDemoObservatory}=slice.actions;
export const observatoryCommand=event=>(dispatch,getState)=>{
 const state=getState(),o=IS_DEMO?state.demo.opening:state.opening,s=state.oasisJourney.observatory||freshObservatory();
 if(!event||!IS_DEMO&&!o.facts.scriptPassed)return;
 const taught=ids=>IS_DEMO||ids.every(id=>o.words[id]?.taughtAt),view=observationOf(s),mark=OBSERVATORY_MARKS.find(m=>m.id===event.id),personal=OBSERVATORY_PERSONAL.find(p=>p.id===event.id);
 let allowed=false;
 if(['start','publish'].includes(event.type)&&o.map==='observatorycourt')allowed=true;
 if(['uncover','align'].includes(event.type)&&o.map==='instrumentworkshop')allowed=true;
 if(event.type==='see'&&o.map==='observationroof')allowed=true;
 if(['hear','help','model','replay','answer'].includes(event.type)&&o.map==='observationroof'&&view&&taught([...view.words,'wasf','shukran']))allowed=true;
 if(['record-model','check'].includes(event.type)&&o.map==='observationrecords')allowed=true;
 if(event.type==='return'&&o.map===({roof:'observationroof',records:'observationrecords'})[event.id])allowed=true;
 if(['mark-model','mark'].includes(event.type)&&o.map==='roofstairs'&&mark&&taught(mark.words))allowed=true;
 if(event.type==='personal'&&o.map==='readerlodging'&&personal&&taught(personal.words))allowed=true;
 if(event.type==='discover'&&o.map==='roofstairs')allowed=true;
 if(event.type==='skip'&&IS_DEMO)allowed=true;
 if(!allowed)return;
 const canonical=event.type==='answer'?{type:'answer',turn:event.turn,id:event.id,selected:event.mode==='written'?writtenObservatoryReply(s,event.text,NATIVE_WORDS):event.selected,mode:event.mode,token:event.token,at:event.at}:event;
 dispatch(slice.actions.observatoryEvent(canonical));
 const next=getState().oasisJourney.observatory;
 if(!IS_DEMO&&next.phase==='reported'&&next.marks.length===4)dispatch(rememberObservatory());
};

export const {resetDemoArchives,resetDemoLibraryScholar}=slice.actions;
export const archivesCommand=event=>(dispatch,getState)=>{
 const state=getState(),o=IS_DEMO?state.demo.opening:state.opening,s=state.oasisJourney.archives||freshArchives();
 if(!event||!IS_DEMO&&!o.facts.observatoryPassed)return;
 const taught=ids=>IS_DEMO||ids.every(id=>o.words[id]?.taughtAt),a=archiveAccount(s),r=ARCHIVE_READING.find(r=>r.id===event.id),stamp=ARCHIVE_STAMPS.find(p=>p.id===event.id);
 let allowed=false;
 if(['start','file'].includes(event.type)&&o.map==='archivegate')allowed=true;
 if(event.type==='inspect'&&o.map===({house:'archivesource',library:'archivegallery'})[event.id])allowed=true;
 if(['uncover','restore'].includes(event.type)&&o.map==='archiveconservation')allowed=true;
 if(['hear','help','model','replay','answer'].includes(event.type)&&o.map==='archivegallery'&&a&&taught([...a.words,'khabar','shukran']))allowed=true;
 if(event.type==='order'&&o.map==='archivegallery')allowed=true;
 if(event.type==='return'&&o.map===({gallery:'archivegallery',conservation:'archiveconservation'})[event.id])allowed=true;
 if(['reading-model','reading'].includes(event.type)&&o.map==='archivestudy'&&r&&taught(r.words))allowed=true;
 if(event.type==='stamp'&&o.map==='archiveconservation'&&stamp&&taught(['khatm',stamp.id==='red'?'color_red':'color_blue']))allowed=true;
 if(event.type==='discover'&&o.map==='librarymarketroad')allowed=true;
 if(event.type==='skip'&&IS_DEMO)allowed=true;
 if(!allowed)return;
 const canonical=event.type==='answer'?{type:'answer',turn:event.turn,id:event.id,selected:event.mode==='written'?writtenArchiveReply(s,event.text,NATIVE_WORDS):event.selected,mode:event.mode,token:event.token,at:event.at}:event;
 dispatch(slice.actions.archivesEvent(canonical));
 const next=getState().oasisJourney.archives;
 if(!IS_DEMO&&next.phase==='filed'&&next.readings.length===4)dispatch(rememberArchives());
};

export const {resetDemoMarketArrival}=slice.actions;
export const marketArrivalCommand=event=>(dispatch,getState)=>{
 const state=getState(),o=IS_DEMO?state.demo.opening:state.opening,s=state.oasisJourney.marketArrival||freshMarketArrival();
 if(!event||!IS_DEMO&&(!o.facts.libraryMasterPassed||!state.oasisJourney.campaign.pages.includes('ancient_library')))return;
 const taught=ids=>IS_DEMO||ids.every(id=>o.words[id]?.taughtAt),a=marketOrder(s),r=MARKET_READING.find(r=>r.id===event.id);
 let allowed=false;
 if(['start','dispatch','sort'].includes(event.type)&&o.map==='marketarrival')allowed=true;
 if(event.type==='inspect'&&o.map===({usama:'marketcaravanserai',kamal:'markettraderhome'})[event.id])allowed=true;
 if(['load','balance'].includes(event.type)&&o.map==='marketweighhouse'&&taught(['mizan','wazn']))allowed=true;
 if(['hear','help','model','replay','answer'].includes(event.type)&&o.map==='marketorderdesk'&&a&&taught(a.words))allowed=true;
 if(event.type==='return'&&o.map===({usama:'marketcaravanserai',kamal:'markettraderhome'})[event.id])allowed=true;
 if(['reading-model','reading'].includes(event.type)&&o.map==='marketorderdesk'&&r&&taught(r.words))allowed=true;
 if(event.type==='mark'&&o.map==='marketweighhouse'&&['red','blue'].includes(event.id)&&taught(['tard','color_'+event.id]))allowed=true;
 if(event.type==='discover'&&o.map==='marketcartroad')allowed=true;
 if(event.type==='skip'&&IS_DEMO)allowed=true;
 if(!allowed)return;
 const canonical=event.type==='answer'?{type:'answer',turn:event.turn,id:event.id,selected:event.mode==='written'?writtenMarketArrivalReply(s,event.text,NATIVE_WORDS):event.selected,mode:event.mode,token:event.token,at:event.at}:event;
 dispatch(slice.actions.marketArrivalEvent(canonical));
 const next=getState().oasisJourney.marketArrival;
 if(!IS_DEMO&&next.phase==='dispatched'&&next.readings.length===4)dispatch(rememberMarketArrival());
};

export const {resetDemoProvisions}=slice.actions;
export const provisionCommand=event=>(dispatch,getState)=>{
 const state=getState(),o=IS_DEMO?state.demo.opening:state.opening,s=state.oasisJourney.provisions||freshProvisions();
 if(!event||!IS_DEMO&&!o.facts.marketArrivalPassed)return;
 const taught=ids=>IS_DEMO||ids.every(id=>o.words[id]?.taughtAt),a=provisionOrder(s),r=PROVISION_READING.find(r=>r.id===event.id);
 let allowed=false;
 if(event.type==='start'&&o.map==='provisionsquare')allowed=true;
 if(['hear','help','model','replay','answer'].includes(event.type)&&o.map==='provisionsquare'&&a&&taught(a.words))allowed=true;
 if(['inspect','reserve'].includes(event.type)&&o.map===({lentils:'provisiongrain',potatoes:'provisiongrocer'})[event.id]&&(event.type==='inspect'||taught(['kis','num_'+event.count,event.item])))allowed=true;
 if(event.type==='stock'&&o.map==='provisionkitchen')allowed=true;
 if(event.type==='return'&&o.map===({lentils:'provisiongrain',potatoes:'provisiongrocer',kitchen:'provisionkitchen',bread:'provisionbread'})[event.id])allowed=true;
 if(['reading-model','reading'].includes(event.type)&&o.map==='provisiongrain'&&r&&taught(r.words))allowed=true;
 if(event.type==='personal'&&o.map==='provisionhome'&&['adas','batatis'].includes(event.id)&&taught([event.id,'salla']))allowed=true;
 if(event.type==='discover'&&o.map==='provisionbread')allowed=true;
 if(event.type==='skip'&&IS_DEMO)allowed=true;
 if(!allowed)return;
 const canonical=event.type==='answer'?{type:'answer',turn:event.turn,id:event.id,selected:event.mode==='written'?writtenProvisionReply(s,event.text,NATIVE_WORDS):event.selected,mode:event.mode,token:event.token,at:event.at}:event;
 dispatch(slice.actions.provisionEvent(canonical));
 const next=getState().oasisJourney.provisions;
 if(!IS_DEMO&&next.phase==='stocked'&&next.readings.length===4)dispatch(rememberProvisions());
};

export const {resetDemoMakers}=slice.actions;
export const makerCommand=event=>(dispatch,getState)=>{
 const state=getState(),o=IS_DEMO?state.demo.opening:state.opening,s=state.oasisJourney.makers||freshMakers();
 if(!event||!IS_DEMO&&!o.facts.provisionsPassed)return;
 const taught=ids=>IS_DEMO||ids.every(id=>o.words[id]?.taughtAt),a=makerOrder(s),r=MAKER_READING.find(r=>r.id===event.id),job=MAKER_JOBS.find(a=>a.id===event.id),minute=state.time.totalGameMinutes;
 let allowed=false;
 if(event.type==='start'&&o.map==='makerscourt')allowed=true;
 if(['hear','help','model','replay','answer'].includes(event.type)&&o.map==='makerscourt'&&a&&taught(a.words))allowed=true;
 if(['inspect','work'].includes(event.type)&&job&&o.map===job.map&&(event.type==='inspect'||taught(job.words)))allowed=true;
 if(event.type==='tick'&&makerWorkDue(s,minute))allowed=true;
 if(event.type==='report'&&o.map==='makerscourt')allowed=true;
 if(event.type==='return'&&(job&&o.map===job.map||event.id==='court'&&o.map==='makerscourt'))allowed=true;
 if(['reading-model','reading'].includes(event.type)&&o.map==='craftlane'&&r&&taught(r.words))allowed=true;
 if(event.type==='personal'&&o.map==='makershome'&&['tin','qumash'].includes(event.id)&&taught([event.id,'madda','qita']))allowed=true;
 if(event.type==='discover'&&o.map==='craftlane')allowed=true;
 if(event.type==='skip'&&IS_DEMO)allowed=true;
 if(!allowed)return;
 const canonical=event.type==='answer'?{type:'answer',turn:event.turn,id:event.id,selected:event.mode==='written'?writtenMakerReply(s,event.text,NATIVE_WORDS):event.selected,mode:event.mode,token:event.token,at:event.at}:['work','tick'].includes(event.type)?{...event,minute}:event;
 dispatch(slice.actions.makerEvent(canonical));
 const next=getState().oasisJourney.makers;
 if(!IS_DEMO&&next.phase==='reported'&&next.readings.length===4)dispatch(rememberMakers());
};

export const {resetDemoExchange}=slice.actions;
export const exchangeCommand=event=>(dispatch,getState)=>{
 const state=getState(),o=IS_DEMO?state.demo.opening:state.opening,s=state.oasisJourney.exchange||freshExchange();
 if(!event||!IS_DEMO&&!o.facts.makersPassed)return;
 const taught=ids=>IS_DEMO||ids.every(id=>o.words[id]?.taughtAt),a=exchangeOrder(s),r=EXCHANGE_READING.find(r=>r.id===event.id);
 let allowed=false;
 if(['start','report'].includes(event.type)&&o.map==='exchangeplaza')allowed=true;
 if(['hear','help','model','replay','answer'].includes(event.type)&&a&&o.map===a.map&&taught(a.words))allowed=true;
 if(event.type==='inspect'&&(event.id==='order'&&o.map==='exchangehouse'||event.id==='bill'&&o.map==='accountroom'))allowed=true;
 if(event.type==='correct'&&o.map==='accountroom'&&taught(['num_3','num_12','fatura','usahhih']))allowed=true;
 if(event.type==='pay'&&o.map==='sharedcounter'&&taught(['num_20','num_8','adfa','baqin']))allowed=true;
 if(event.type==='return'&&({court:'exchangeplaza',bill:'accountroom',payment:'sharedcounter',order:'exchangehouse'})[event.id]===o.map)allowed=true;
 if(['reading-model','reading'].includes(event.type)&&o.map==='ledgerlane'&&r&&taught(r.words))allowed=true;
 if(event.type==='personal'&&o.map==='accountanthome'&&taught(['fatura','hisab','sahih','uraji']))allowed=true;
 if(event.type==='discover'&&o.map==='ledgerlane')allowed=true;
 if(event.type==='skip'&&IS_DEMO)allowed=true;
 if(!allowed)return;
 const canonical=event.type==='answer'?{type:'answer',turn:event.turn,id:event.id,selected:event.mode==='written'?writtenExchangeReply(s,event.text,NATIVE_WORDS):event.selected,mode:event.mode,token:event.token,at:event.at}:event;
 dispatch(slice.actions.exchangeEvent(canonical));
 const next=getState().oasisJourney.exchange;
 if(!IS_DEMO&&next.phase==='reported'&&next.readings.length===4)dispatch(rememberExchange());
};

export const {resetDemoEvening}=slice.actions;
export const eveningCommand=event=>(dispatch,getState)=>{
 const state=getState(),o=IS_DEMO?state.demo.opening:state.opening,s=state.oasisJourney.evening||freshEvening();
 if(!event||!IS_DEMO&&!o.facts.exchangePassed)return;
 const taught=ids=>IS_DEMO||ids.every(id=>o.words[id]?.taughtAt),g=eveningOrder(s),r=EVENING_READING.find(r=>r.id===event.id);let allowed=false;
 if(['start','report'].includes(event.type)&&o.map==='eveningsquare')allowed=true;
 if(['hear','help','model','replay','answer'].includes(event.type)&&g&&o.map===g.map&&taught(g.words))allowed=true;
 if(event.type==='inspect'&&event.id===o.map&&['coffeeroom','storyroom','inncourt'].includes(o.map))allowed=true;
 if(event.type==='reserve'&&event.room===o.map&&['coffeeroom','storyroom','inncourt'].includes(o.map)&&g&&taught(g.words))allowed=true;
 if(event.type==='invite'&&o.map==='inncourt'&&g&&event.id===g.id&&taught(g.words))allowed=true;
 if(event.type==='return'&&({court:'eveningsquare',coffee:'coffeeroom',quiet:'storyroom',larger:'inncourt'})[event.id]===o.map)allowed=true;
 if(['reading-model','reading'].includes(event.type)&&o.map==='lanternlane'&&r&&taught(r.words))allowed=true;
 if(event.type==='personal'&&o.map==='guestroom'&&taught(['mawid','liqa','hadi','hudu']))allowed=true;
 if(event.type==='discover'&&o.map==='lanternlane')allowed=true;
 if(event.type==='skip'&&IS_DEMO)allowed=true;
 if(!allowed)return;
 const canonical=event.type==='answer'?{type:'answer',turn:event.turn,id:event.id,selected:event.mode==='written'?writtenEveningReply(s,event.text,NATIVE_WORDS):event.selected,mode:event.mode,token:event.token,at:event.at}:event;
 dispatch(slice.actions.eveningEvent(canonical));const next=getState().oasisJourney.evening;
 if(!IS_DEMO&&next.phase==='reported'&&next.readings.length===4)dispatch(rememberEvening());
};

export const councilCommand=event=>(dispatch,getState)=>{
 const state=getState(),o=IS_DEMO?state.demo.opening:state.opening,s=state.oasisJourney.council||freshCouncil();
 if(!event||!IS_DEMO&&!o.facts.eveningPassed)return;
 const taught=ids=>IS_DEMO||ids.every(id=>o.words[id]?.taughtAt),request=councilOrder(s),speaker=councilSpeaker(s),r=COUNCIL_READING.find(r=>r.id===event.id);let allowed=false;
 if(['start','report'].includes(event.type)&&o.map==='councilcourt')allowed=true;
 if(event.type==='inspect'&&['stock','cart'].includes(event.id)&&o.map==='warehouse')allowed=true;
 if(['hear','help','model','replay','answer'].includes(event.type)&&speaker&&o.map===speaker.map&&taught(COUNCIL_TALK_WORDS))allowed=true;
 if(event.type==='propose'&&o.map==='councilroom'&&request&&taught(COUNCIL_TALK_WORDS))allowed=true;
 if(event.type==='load'&&o.map==='warehouse'&&taught(COUNCIL_TALK_WORDS))allowed=true;
 if(event.type==='send'&&o.map==='traderoad'&&taught(COUNCIL_TALK_WORDS))allowed=true;
 if(event.type==='return'&&({council:'councilcourt',warehouse:'warehouse',kitchen:'provisionkitchen',court:'inncourt'})[event.id]===o.map)allowed=true;
 if(['reading-model','reading'].includes(event.type)&&o.map==='contractroom'&&r&&taught(r.words))allowed=true;
 if(event.type==='personal'&&o.map==='contractroom'&&taught(['wathiqa','tarikh','tawqi']))allowed=true;
 if(event.type==='discover'&&o.map==='farmlandroad')allowed=true;
 if(event.type==='skip'&&IS_DEMO)allowed=true;
 if(!allowed)return;
 const canonical=event.type==='answer'?{type:'answer',id:event.id,turn:event.turn,selected:event.mode==='written'?writtenCouncilReply(s,event.text,{...NATIVE_WORDS}):event.selected,mode:event.mode,token:event.token,at:event.at}:event;
 dispatch(slice.actions.councilEvent(canonical));
 const next=getState().oasisJourney.council;if(!IS_DEMO&&next.phase==='reported'&&next.readings.length===4)dispatch(rememberCouncil());
};
export const {resetDemoCouncil}=slice.actions;

export const {resetDemoMarketScholar}=slice.actions;

export const {resetDemoFarmVillage}=slice.actions;
export const farmVillageCommand=event=>(dispatch,getState)=>{
 const state=getState(),o=IS_DEMO?state.demo.opening:state.opening,s=state.oasisJourney.farmVillage||freshFarmVillage();
 if(!event||!IS_DEMO&&(!o.facts.marketMasterPassed||!state.oasisJourney.campaign.pages.includes('desert_marketplace')))return;
 const taught=ids=>IS_DEMO||ids.every(id=>o.words[id]?.taughtAt),request=farmVillageOrder(s),r=FARM_VILLAGE_READING.find(r=>r.id===event.id);let allowed=false;
 if(['start','report'].includes(event.type)&&o.map==='farmsquare')allowed=true;
 if(event.type==='inspect'&&({wash:'toolshed',seeds:'toolshed',prepared:'fieldlane',mature:'fieldlane'})[event.id]===o.map)allowed=true;
 if(['hear','help','model','replay','answer'].includes(event.type)&&request&&o.map===request.map&&taught(FARM_VILLAGE_TALK_WORDS))allowed=true;
 if(event.type==='wash'&&o.map==='toolshed'&&taught(['aghsil','maa','salla','num_2']))allowed=true;
 if(event.type==='sow'&&o.map==='fieldlane'&&taught(['azra','badhra','turab','haql']))allowed=true;
 if(['harvest','load'].includes(event.type)&&o.map==='fieldlane'&&taught(['ajma','ahmil','jazar','salla','num_2']))allowed=true;
 if(['stock','prepare'].includes(event.type)&&o.map==='farmkitchen'&&taught(['ahmil','jazar','salla','num_2']))allowed=true;
 if(event.type==='return'&&({grower:'farmsquare',shed:'toolshed',field:'fieldlane',kitchen:'farmkitchen'})[event.id]===o.map)allowed=true;
 if(['reading-model','reading'].includes(event.type)&&o.map==='farmneighbour'&&r&&taught(r.words))allowed=true;
 if(event.type==='personal'&&o.map==='farmhouse'&&taught(['aamal','artah','sabahTime','masa']))allowed=true;
 if(event.type==='discover'&&o.map==='farmneighbour')allowed=true;
 if(event.type==='skip'&&IS_DEMO)allowed=true;
 if(!allowed)return;
 const canonical=event.type==='answer'?{type:'answer',id:event.id,turn:event.turn,selected:event.mode==='written'?writtenFarmVillageReply(s,event.text,NATIVE_WORDS):event.selected,mode:event.mode,token:event.token,at:event.at}:event;
 dispatch(slice.actions.farmVillageEvent(canonical));const next=getState().oasisJourney.farmVillage;
 if(!IS_DEMO&&next.phase==='reported'&&next.readings.length===4)dispatch(rememberFarmVillage());
};

export const {resetDemoCanal}=slice.actions;
export const {resetDemoOrchard}=slice.actions;
export const orchardCommand=event=>(dispatch,getState)=>{
 const state=getState(),o=IS_DEMO?state.demo.opening:state.opening,s=state.oasisJourney.orchard||freshOrchard();
 if(!event||!IS_DEMO&&(!o.facts.canalPassed||!state.oasisJourney.campaign.pages.includes('desert_marketplace')))return;
 const taught=ids=>IS_DEMO||ids.every(id=>o.words[id]?.taughtAt),request=orchardOrder(s),r=ORCHARD_READING.find(r=>r.id===event.id);let allowed=false;
 if(['start','report'].includes(event.type)&&o.map==='sortingyard')allowed=true;
 if(event.type==='inspect'&&(ORCHARD_LOTS.some(l=>l.id===event.id)?o.map==='sortingyard':({'store-bench':'fruitstore','kitchen-bench':'preservingkitchen'})[event.id]===o.map))allowed=true;
 if(['hear','help','model','replay','answer'].includes(event.type)&&request&&o.map==='sortingyard'&&taught(ORCHARD_TALK_WORDS))allowed=true;
 if(event.type==='allocate'&&o.map==='sortingyard'&&event.bench===event.lot){const lot=ORCHARD_LOTS.find(l=>l.id===event.lot);if(lot&&taught([lot.fruit,...lot.qualities,'akhtar','afriz','salla','num_2','num_3']))allowed=true;}
 if(event.type==='load'&&o.map==='sortingyard'&&taught(['salla','num_2','num_3']))allowed=true;
 if(event.type==='deliver'&&['fruitstore','preservingkitchen'].includes(o.map)&&event.destination===o.map&&taught(ORCHARD_TALK_WORDS))allowed=true;
 if(event.type==='return'&&({sorter:'sortingyard',store:'fruitstore',kitchen:'preservingkitchen',path:'fruitpath'})[event.id]===o.map)allowed=true;
 if(['reading-model','reading'].includes(event.type)&&o.map==='orchardhome'&&r&&taught(r.words))allowed=true;
 if(event.type==='personal'&&o.map==='orchardhome'&&taught(['tuffah','inab','akhtar']))allowed=true;
 if(event.type==='discover'&&o.map==='fruitpath')allowed=true;
 if(event.type==='skip'&&IS_DEMO)allowed=true;
 if(!allowed)return;
 const canonical=event.type==='answer'?{type:'answer',id:event.id,turn:event.turn,selected:event.mode==='written'?writtenOrchardReply(s,event.text,NATIVE_WORDS):event.selected,mode:event.mode,token:event.token,at:event.at}:event;
 dispatch(slice.actions.orchardEvent(canonical));const next=getState().oasisJourney.orchard;
 if(!IS_DEMO&&next.reported&&next.readings.length===4)dispatch(rememberOrchard());
};
export const canalCommand=event=>(dispatch,getState)=>{
 const state=getState(),o=IS_DEMO?state.demo.opening:state.opening,s=state.oasisJourney.water||freshCanal();
 if(!event||!IS_DEMO&&(!o.facts.farmVillagePassed||!o.facts.marketMasterPassed||!state.oasisJourney.campaign.pages.includes('desert_marketplace')))return;
 const taught=ids=>IS_DEMO||ids.every(id=>o.words[id]?.taughtAt),request=canalOrder(s),r=CANAL_READING.find(r=>r.id===event.id);let allowed=false;
 if(['start','report'].includes(event.type)&&o.map==='canaljunction')allowed=true;
 if(event.type==='inspect'&&({source:'canaljunction',selector:'canaljunction','left-control':'canaljunction','right-control':'canaljunction','garden-basin':'watergarden','store-basin':'pumpstore'})[event.id]===o.map)allowed=true;
 if(['hear','help','model','replay','answer'].includes(event.type)&&request&&o.map===request.map&&taught(CANAL_TALK_WORDS))allowed=true;
 if(event.type==='operate'&&o.map==='canaljunction'&&typeof event.operation==='string'){
  const [action,side]=event.operation.split(':'),control=action==='redirect'?'selector':side;
  if(event.control===control&&['redirect','open','close'].includes(action)&&['left','right'].includes(side)&&taught(['iftahi','aghliqi','wajjihi','aftah','ughliq','uwajjih','yasar','yamin','maa','qanaa','tartib']))allowed=true;
 }
 if(event.type==='observe'&&({garden:'watergarden',store:'pumpstore'})[event.id]===o.map&&taught(['maa','hawd','yasar','yamin']))allowed=true;
 if(event.type==='return'&&({caretaker:'canaljunction',selector:'channelroute',garden:'watergarden',store:'pumpstore'})[event.id]===o.map)allowed=true;
 if(['reading-model','reading'].includes(event.type)&&o.map==='sluicehouse'&&r&&taught(r.words))allowed=true;
 if(event.type==='personal'&&o.map==='caretakerhome'&&taught(['qanaa','yasar','yamin']))allowed=true;
 if(event.type==='discover'&&o.map==='channelroute')allowed=true;
 if(event.type==='skip'&&IS_DEMO)allowed=true;
 if(!allowed)return;
 const canonical=event.type==='answer'?{type:'answer',id:event.id,turn:event.turn,selected:event.mode==='written'?writtenCanalReply(s,event.text,NATIVE_WORDS):event.selected,mode:event.mode,token:event.token,at:event.at}:event;
 dispatch(slice.actions.canalEvent(canonical));const next=getState().oasisJourney.water;
 if(!IS_DEMO&&next.reported&&next.readings.length===4)dispatch(rememberCanal());
};

export const {resetDemoAnimalCare}=slice.actions;
export const animalCareCommand=event=>(dispatch,getState)=>{const canonical=canonicalAnimalCareCommand(getState(),event,IS_DEMO);if(canonical){dispatch(slice.actions.animalCareEvent(canonical));const next=getState().oasisJourney.animalCare;if(!IS_DEMO&&next.reported&&next.readings.length===4)dispatch(rememberAnimalCare());}};

export const {resetDemoFarmWorkshops}=slice.actions;
export const farmWorkshopsCommand=event=>(dispatch,getState)=>{const canonical=canonicalFarmWorkshopsCommand(getState(),event,IS_DEMO);if(canonical){dispatch(slice.actions.farmWorkshopsEvent(canonical));const next=getState().oasisJourney.farmWorkshops;if(!IS_DEMO&&next.reported&&next.readings.length===4)dispatch(rememberFarmWorkshops());}};

export const {resetDemoHarvest}=slice.actions;
export const {resetDemoBedouinWelcome,setDemoBedouinWelcomeMoment}=slice.actions;
export const {resetDemoFarmlandScholar}=slice.actions;
export const harvestCommand=event=>(dispatch,getState)=>{const canonical=canonicalHarvestCommand(getState(),event,IS_DEMO);if(canonical){dispatch(slice.actions.harvestEvent(canonical));const next=getState().oasisJourney.harvest;if(!IS_DEMO&&next.reported&&next.readings.length===4)dispatch(rememberHarvest());}};

export const bedouinWelcomeCommand=(event,physical)=>(dispatch,getState)=>{
 const canonical=canonicalBedouinWelcomeCommand(getState(),event,IS_DEMO,physical);
 if(canonical){dispatch(slice.actions.bedouinWelcomeEvent(canonical));const s=getState().oasisJourney.campWelcome;if(!IS_DEMO&&s.reported&&s.readings.length===4)dispatch(rememberBedouinWelcome());}
};

export const {resetDemoBedouinHerds,setDemoBedouinHerdsMoment}=slice.actions;
export const bedouinHerdsCommand=(event,physical)=>(dispatch,getState)=>{
 const canonical=canonicalBedouinHerdsCommand(getState(),event,IS_DEMO,physical);
 if(canonical){dispatch(slice.actions.bedouinHerdsEvent(canonical));const s=getState().oasisJourney.campHerds;if(!IS_DEMO&&s.reported&&s.readings.length===4)dispatch(rememberBedouinHerds());}
};

export const {resetDemoBedouinWeavers,setDemoBedouinWeaversMoment}=slice.actions;
export const bedouinWeaversCommand=(event,physical)=>(dispatch,getState)=>{
 const canonical=canonicalBedouinWeaversCommand(getState(),event,IS_DEMO,physical);
 if(canonical){dispatch(slice.actions.bedouinWeaversEvent(canonical));const s=getState().oasisJourney.campWeavers;if(!IS_DEMO&&s.reported&&s.readings.length===5)dispatch(rememberBedouinWeavers());}
};

export const {resetDemoBedouinStories,setDemoBedouinStoriesMoment}=slice.actions;
export const bedouinStoriesCommand=(event,physical)=>(dispatch,getState)=>{
 const canonical=canonicalBedouinStoriesCommand(getState(),event,IS_DEMO,physical);
 if(canonical){dispatch(slice.actions.bedouinStoriesEvent(canonical));const s=getState().oasisJourney.campStories;if(!IS_DEMO&&s.reported&&s.readings.length===4)dispatch(rememberBedouinStories());}
};

export const {resetDemoBedouinStars,setDemoBedouinStarsMoment}=slice.actions;
export const bedouinStarsCommand=(event,physical)=>(dispatch,getState)=>{
 const canonical=canonicalBedouinStarsCommand(getState(),event,IS_DEMO,physical);
 if(canonical){dispatch(slice.actions.bedouinStarsEvent(canonical));const s=getState().oasisJourney.campStars;if(!IS_DEMO&&s.reported&&s.readings.length===4)dispatch(rememberBedouinStars());}
};

export const {resetDemoBedouinDeparture,setDemoBedouinDepartureMoment}=slice.actions;
export const bedouinDepartureCommand=(event,physical)=>(dispatch,getState)=>{
 const canonical=canonicalBedouinDepartureCommand(getState(),event,IS_DEMO,physical);
 if(canonical){dispatch(slice.actions.bedouinDepartureEvent(canonical));const s=getState().oasisJourney.campDeparture;if(!IS_DEMO&&s.reported&&s.readings.length===5)dispatch(rememberBedouinDeparture());}
};

export const {resetDemoMountainHealer,setDemoMountainHealerMoment}=slice.actions;
export const mountainHealerCommand=(event,physical)=>(dispatch,getState)=>{
 const canonical=canonicalMountainHealerCommand(getState(),event,IS_DEMO,physical);if(!canonical)return;
 dispatch(slice.actions.mountainHealerEvent(canonical));
 const state=getState();if(!IS_DEMO&&mountainHealerAvailable(state)&&mountainHealerStoryReady(state.oasisJourney.mountainHealer))dispatch(rememberMountainHealer());
};
export const startMountainHealerTrial=payload=>(dispatch,getState)=>{
 const state=getState(),o=state.opening,p=o?.position;
 if(IS_DEMO||payload?.district!=='mountainHealer'||!Number.isFinite(payload.at)||!mountainHealerReadiness(state,payload.at).ready||o.map!=='healerreception'||!p||Math.abs(p.x-19)+Math.abs(p.y-11)>1)return;
 dispatch(startOpeningTrial(payload));
};

export const {resetDemoMountainArrival,setDemoMountainArrivalMoment}=slice.actions;
export const mountainArrivalCommand=(event,physical)=>(dispatch,getState)=>{
 const canonical=canonicalMountainArrivalCommand(getState(),event,IS_DEMO,physical);
 if(!canonical)return;
 dispatch(slice.actions.mountainArrivalEvent(canonical));
 const state=getState();if(!IS_DEMO&&mountainArrivalAvailable(state)&&mountainArrivalStoryReady(state.oasisJourney.mountainArrival))dispatch(rememberMountainArrival());
};

export const startMountainArrivalTrial=payload=>(dispatch,getState)=>{
 const state=getState(),o=state.opening,p=o?.position;
 if(IS_DEMO||payload?.district!=='mountainArrival'||!Number.isFinite(payload.at)||!mountainArrivalReadiness(state,payload.at).ready||o.map!=='ridgeguidehouse'||!p||Math.abs(p.x-13)+Math.abs(p.y-10)>1)return;
 dispatch(startOpeningTrial(payload));
};

export const {resetDemoBedouinScholar}=slice.actions;

export const {resetDemoMountainHearth,setDemoMountainHearthMoment}=slice.actions;
export const mountainHearthCommand=(event,physical)=>(dispatch,getState)=>{
 const canonical=canonicalMountainHearthCommand(getState(),event,IS_DEMO,physical);if(!canonical)return;
 dispatch(slice.actions.mountainHearthEvent(canonical));
 const state=getState();if(!IS_DEMO&&mountainHearthAvailable(state)&&mountainHearthStoryReady(state.oasisJourney.mountainHearth))dispatch(rememberMountainHearth());
};
export const startMountainHearthTrial=payload=>(dispatch,getState)=>{
 const state=getState(),o=state.opening,p=o?.position;
 if(IS_DEMO||payload?.district!=='mountainHearth'||!Number.isFinite(payload.at)||!mountainHearthReadiness(state,payload.at).ready||o.map!=='hearthlane'||!p||Math.abs(p.x-43)+Math.abs(p.y-35)>1)return;
 dispatch(startOpeningTrial(payload));
};

export const {resetDemoMountainWeather,setDemoMountainWeatherMoment}=slice.actions;
export const mountainWeatherCommand=(event,physical)=>(dispatch,getState)=>{
 const canonical=canonicalMountainWeatherCommand(getState(),event,IS_DEMO,physical);if(!canonical)return;
 dispatch(slice.actions.mountainWeatherEvent(canonical));
 const state=getState();if(!IS_DEMO&&mountainWeatherAvailable(state)&&mountainWeatherStoryReady(state.oasisJourney.mountainWeather))dispatch(rememberMountainWeather());
};

export const startMountainWeatherTrial=payload=>(dispatch,getState)=>{
 const state=getState(),o=state.opening,p=o?.position;
 if(IS_DEMO||payload?.district!=='mountainWeather'||!Number.isFinite(payload.at)||!mountainWeatherReadiness(state,payload.at).ready||o.map!=='weatherridge'||!p||Math.abs(p.x-49)+Math.abs(p.y-29)>1)return;
 dispatch(startOpeningTrial(payload));
};

export const {resetDemoMountainShelter,setDemoMountainShelterMoment}=slice.actions;
export const mountainShelterCommand=(event,physical)=>(dispatch,getState)=>{
 const canonical=canonicalMountainShelterCommand(getState(),event,IS_DEMO,physical);if(!canonical)return;
 dispatch(slice.actions.mountainShelterEvent(canonical));
 const state=getState();if(!IS_DEMO&&mountainShelterAvailable(state)&&mountainShelterStoryReady(state.oasisJourney.mountainShelter))dispatch(rememberMountainShelter());
};

export const startMountainShelterTrial=payload=>(dispatch,getState)=>{
 const state=getState(),o=state.opening,p=o?.position;
 if(IS_DEMO||payload?.district!=='mountainShelter'||!Number.isFinite(payload.at)||!mountainShelterReadiness(state,payload.at).ready||o.map!=='sheltercourt'||!p||Math.abs(p.x-49)+Math.abs(p.y-29)>1)return;
 dispatch(startOpeningTrial(payload));
};

export const {setDemoCoastalPlayerIntegrationMoment,resetDemoCoastalPlayerIntegration}=slice.actions;
export const coastalPlayerIntegrationCommand=({id,event,physical})=>(dispatch,getState)=>{const d=coastalPlayerIntegrationDistrict(id);if(!d)return false;const changed=dispatch(connectedCoastalCommand(id,event,physical,{demo:IS_DEMO,replaceLeaf:leaf=>slice.actions.setCoastalPlayerIntegrationState({id,leaf}),replaceAccount:account=>slice.actions.setCoastalPlayerIntegrationState({id,...account})}));if(changed&&!IS_DEMO&&d.storyReady&&d.available(getState())&&d.storyReady(getState().oasisJourney[id]))dispatch(rememberCoastalPlayerIntegration(id));return changed;};
export const startCoastalPlayerIntegrationTrial=({id,payload,physical})=>coastalPlayerIntegrationTrial(id,payload,physical,{demo:IS_DEMO,startTrial:startOpeningTrial});
export const {resetDemoCoastalBoatyard,setDemoCoastalBoatyardMoment}=slice.actions;
export const coastalBoatyardCommand=(event,physical)=>(dispatch,getState)=>{
 const changed=dispatch(coastalBoatyardCommandAction(event,physical,{demo:IS_DEMO,replaceLeaf:leaf=>slice.actions.setCoastalBoatyardState(leaf)}));
 if(!changed)return false;
 const state=getState();
 if(!IS_DEMO&&coastalBoatyardAvailable(state)&&coastalBoatyardStoryReady(state.oasisJourney.coastalBoatyard))dispatch(rememberCoastalBoatyard());
 return true;
};
export const startCoastalBoatyardTrial=(payload,physical)=>coastalBoatyardTrialAction(payload,{startTrial:startOpeningTrial,demo:IS_DEMO,physical});
export const {resetDemoCoastalArrival,setDemoCoastalArrivalMoment}=slice.actions;
export const coastalArrivalCommand=(event,physical)=>(dispatch,getState)=>{
 const next=coastalArrivalCommandResult(getState(),event,{demo:IS_DEMO,physical});if(!next)return;
 dispatch(slice.actions.setCoastalArrivalState(next));
 const state=getState();if(!IS_DEMO&&coastalArrivalAvailable(state)&&coastalArrivalStoryReady(state.oasisJourney.coastalArrival))dispatch(rememberCoastalArrival());
};
export const startCoastalArrivalTrial=payload=>(dispatch,getState)=>{
 const state=getState(),o=state.opening,p=o?.position;
 if(IS_DEMO||payload?.district!=='coastalArrival'||!Number.isFinite(payload.at)||!coastalArrivalReadiness(state,payload.at).ready||o.map!=='harbourlookout'||!p||Math.abs(p.x-30)+Math.abs(p.y-29)>1)return;
 dispatch(startOpeningTrial(payload));
};
export const {resetDemoMountainPass,setDemoMountainPassMoment}=slice.actions;
export const mountainPassCommand=(event,physical)=>(dispatch,getState)=>{
 const canonical=canonicalMountainPassCommand(getState(),event,IS_DEMO,physical);if(!canonical)return;
 dispatch(slice.actions.mountainPassEvent(canonical));
 const state=getState();if(!IS_DEMO&&mountainPassAvailable(state)&&mountainPassStoryReady(state.oasisJourney.mountainPass))dispatch(rememberMountainPass());
};

export const startMountainPassTrial=payload=>(dispatch,getState)=>{
 const state=getState(),o=state.opening,p=o?.position;
 if(IS_DEMO||payload?.district!=='mountainPass'||!Number.isFinite(payload.at)||!mountainPassReadiness(state,payload.at).ready||o.map!=='passcourt'||!p||Math.abs(p.x-49)+Math.abs(p.y-29)>1)return;
 dispatch(startOpeningTrial(payload));
};

export const {setDemoPalaceEndingRegistrationMoment,resetDemoPalaceEndingRegistration}=slice.actions;
export const palaceEndingRegistrationCommand=({event,physical})=>(dispatch,getState)=>dispatch(palaceEndingRegistrationCommandAction(event,physical,{demo:IS_DEMO,replaceJourney:account=>slice.actions.setPalaceEndingRegistrationState(account)}));
