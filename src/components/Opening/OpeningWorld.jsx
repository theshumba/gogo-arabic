import {OPENING_PLACEMENTS} from '../../data/opening/placements.js';
import CampaignCompleteStoryConnectionMoment from './CampaignCompleteStoryConnectionMoment.jsx';
import {storyConnectionPhysical} from '../../services/campaignCompleteStoryConnectionRuntime.js';
import CampaignCompleteControllerMenu,{campaignCompleteControllerMenuHoldWorld} from './CampaignCompleteControllerMenu.jsx';
import {createWorldStreamingLifecycle,worldStreamingDisposeOpeningGame} from '../../services/worldStreamingLifecycle.js';
import ProfessionDepthCompletePreviewMoment from './ProfessionDepthCompletePreviewMoment.jsx';
import {professionDepthCompletePreviewPhysical} from '../../data/oasis/professionDepthCompletePreviewRuntime.js';
import FocusJourneysCompletePreviewMoment from './FocusJourneysCompletePreviewMoment.jsx';
import FocusJourneysCompletePreviewTravel from './FocusJourneysCompletePreviewTravel.jsx';
import PostStoryCompletePreviewMoment from './PostStoryCompletePreviewMoment.jsx';
import PostStoryCompletePreviewTravel from './PostStoryCompletePreviewTravel.jsx';
import {postStoryDestination} from '../../data/oasis/postStoryCompletePreviewPlaces.js';
import PalaceEndingRegistrationPlayerMoment from'./PalaceEndingRegistrationPlayerMoment.jsx';import{PALACE_ENDING_DEMO_MOMENTS}from'../../data/oasis/palaceEndingDemo.js';import{palaceEndingRegistrationDemoPose}from'../../data/oasis/PalaceEndingRegistrationBridge.js';import{setDemoPalaceEndingRegistrationMoment,resetDemoPalaceEndingRegistration}from'../../store/slices/oasisJourneySlice.js';import{resetDemoPalaceEndingRegistrationChecks}from'../../store/slices/demoSlice.js';
import{PALACE_SCHOLAR_REGISTRATION_NAMES}from'../../data/oasis/PalaceScholarRegistrationBridge.js';
import{PALACE_AUDIENCE_NAMES}from'../../data/oasis/palaceAudiencePlaces.js';
import{PALACE_COUNCIL_NAMES}from'../../data/oasis/palaceCouncilPlaces.js';
const COASTAL_PLAYER_INTEGRATION_DISTRICTS=COASTAL_PLAYER_INTEGRATION_DISTRICTS_ALL.filter(d=>["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar"].includes(d.id));
import CoastalPlayerIntegrationMoment,{coastalPlayerIntegrationScreen} from './CoastalPlayerIntegrationMoment.jsx';
import {COASTAL_PLAYER_INTEGRATION_DISTRICTS as COASTAL_PLAYER_INTEGRATION_DISTRICTS_ALL} from '../../data/oasis/coastalPlayerIntegrationRegistry.js';
import {coastalPlayerIntegrationPhysical} from '../../data/oasis/coastalPlayerIntegrationScene.js';
import {setDemoCoastalPlayerIntegrationMoment,resetDemoCoastalPlayerIntegration} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoCoastalPlayerIntegrationChecks} from '../../store/slices/demoSlice.js';
import CoastalBoatyardPlayerMoment from './CoastalBoatyardPlayerMoment.jsx';
import {freshCoastalBoatyard,coastalBoatyardObjective} from '../../data/oasis/coastalBoatyard.js';
import {COASTAL_BOATYARD_NAMES} from '../../data/oasis/coastalBoatyardPlaces.js';
import {COASTAL_BOATYARD_DEMO_MOMENTS,coastalBoatyardDemoPose} from '../../data/oasis/coastalBoatyardDemo.js';
import {coastalBoatyardPhysicalSnapshot} from '../../data/oasis/coastalBoatyardPlayerBridge.js';
import {resetDemoCoastalBoatyard,setDemoCoastalBoatyardMoment} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoCoastalBoatyardChecks} from '../../store/slices/demoSlice.js';
import CoastalArrivalConnectedMoment from './CoastalArrivalConnectedMoment.jsx';
import {freshCoastalArrival,coastalArrivalObjective} from '../../data/oasis/coastalArrival.js';
import {COASTAL_ARRIVAL_NAMES} from '../../data/oasis/coastalArrivalPlaces.js';
import {COASTAL_ARRIVAL_DEMO_MOMENTS,coastalArrivalDemoPose} from '../../data/oasis/coastalArrivalDemo.js';
import {resetDemoCoastalArrival,setDemoCoastalArrivalMoment} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoCoastalArrivalChecks} from '../../store/slices/demoSlice.js';
import MountainScholarMoment from './MountainScholarMoment.jsx';
import {mountainScholarObjective} from '../../data/oasis/mountainScholar.js';
import {MOUNTAIN_SCHOLAR_NAMES,MOUNTAIN_SCHOLAR_POSE} from '../../data/oasis/mountainScholarPlaces.js';
import {resetDemoMountainScholar} from '../../data/oasis/mountainScholarActions.js';
import MountainPassMoment from './MountainPassMoment.jsx';
import {freshMountainPass,mountainPassObjective} from '../../data/oasis/mountainPass.js';
import {MOUNTAIN_PASS_NAMES} from '../../data/oasis/mountainPassPlaces.js';
import {MOUNTAIN_PASS_DEMO_MOMENTS,mountainPassDemoPose} from '../../data/oasis/mountainPassDemo.js';
import {resetDemoMountainPass,setDemoMountainPassMoment} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoMountainPassChecks} from '../../store/slices/demoSlice.js';
import MountainShelterMoment from './MountainShelterMoment.jsx';
import {freshMountainShelter,mountainShelterObjective} from '../../data/oasis/mountainShelter.js';
import {MOUNTAIN_SHELTER_NAMES} from '../../data/oasis/mountainShelterPlaces.js';
import {MOUNTAIN_SHELTER_DEMO_MOMENTS,mountainShelterDemoPose} from '../../data/oasis/mountainShelterDemo.js';
import {resetDemoMountainShelter,setDemoMountainShelterMoment} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoMountainShelterChecks} from '../../store/slices/demoSlice.js';
import MountainWeatherMoment from './MountainWeatherMoment.jsx';
import {freshMountainWeather,mountainWeatherObjective} from '../../data/oasis/mountainWeather.js';
import {MOUNTAIN_WEATHER_NAMES} from '../../data/oasis/mountainWeatherPlaces.js';
import {MOUNTAIN_WEATHER_DEMO_MOMENTS,mountainWeatherDemoPose} from '../../data/oasis/mountainWeatherDemo.js';
import {resetDemoMountainWeather,setDemoMountainWeatherMoment} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoMountainWeatherChecks} from '../../store/slices/demoSlice.js';
import MountainHearthMoment from './MountainHearthMoment.jsx';
import {freshMountainHearth,mountainHearthObjective} from '../../data/oasis/mountainHearth.js';
import {MOUNTAIN_HEARTH_NAMES} from '../../data/oasis/mountainHearthPlaces.js';
import {MOUNTAIN_HEARTH_DEMO_MOMENTS,mountainHearthDemoPose} from '../../data/oasis/mountainHearthDemo.js';
import {resetDemoMountainHearth,setDemoMountainHearthMoment} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoMountainHearthChecks} from '../../store/slices/demoSlice.js';
import MountainHealerMoment from './MountainHealerMoment.jsx';
import {freshMountainHealer,mountainHealerObjective} from '../../data/oasis/mountainHealer.js';
import {MOUNTAIN_HEALER_NAMES} from '../../data/oasis/mountainHealerPlaces.js';
import {MOUNTAIN_HEALER_DEMO_MOMENTS,mountainHealerDemoPose} from '../../data/oasis/mountainHealerDemo.js';
import {resetDemoMountainHealer,setDemoMountainHealerMoment} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoMountainHealerChecks} from '../../store/slices/demoSlice.js';
import MountainArrivalMoment from './MountainArrivalMoment.jsx';
import {freshMountainArrival,mountainArrivalObjective} from '../../data/oasis/mountainArrival.js';
import {MOUNTAIN_ARRIVAL_NAMES} from '../../data/oasis/mountainArrivalPlaces.js';
import {MOUNTAIN_ARRIVAL_DEMO_MOMENTS,mountainArrivalDemoPose} from '../../data/oasis/mountainArrivalDemo.js';
import {resetDemoMountainArrival,setDemoMountainArrivalMoment} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoMountainArrivalChecks} from '../../store/slices/demoSlice.js';
import BedouinScholarMoment from './BedouinScholarMoment.jsx';
import {bedouinScholarObjective} from '../../data/oasis/bedouinScholar.js';
import {resetDemoBedouinScholar} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoBedouinScholarChecks} from '../../store/slices/demoSlice.js';
import BedouinDepartureMoment from './BedouinDepartureMoment.jsx';
import {freshBedouinDeparture,bedouinDepartureObjective} from '../../data/oasis/bedouinDeparture.js';
import {BEDOUIN_DEPARTURE_NAMES} from '../../data/oasis/bedouinDeparturePlaces.js';
import {resetDemoBedouinDeparture,setDemoBedouinDepartureMoment} from '../../store/slices/oasisJourneySlice.js';
import {BEDOUIN_DEPARTURE_DEMO_MOMENTS} from '../../data/oasis/bedouinDepartureDemo.js';
import {resetDemoBedouinDepartureChecks} from '../../store/slices/demoSlice.js';
import BedouinStarsMoment from './BedouinStarsMoment.jsx';
import {freshBedouinStars,bedouinStarsObjective} from '../../data/oasis/bedouinStars.js';
import {BEDOUIN_STARS_NAMES} from '../../data/oasis/bedouinStarsPlaces.js';
import {resetDemoBedouinStars,setDemoBedouinStarsMoment} from '../../store/slices/oasisJourneySlice.js';
import {BEDOUIN_STARS_DEMO_MOMENTS} from '../../data/oasis/bedouinStarsDemo.js';
import {resetDemoBedouinStarsChecks} from '../../store/slices/demoSlice.js';
import BedouinStoriesMoment from './BedouinStoriesMoment.jsx';
import {freshBedouinStories,bedouinStoriesObjective} from '../../data/oasis/bedouinStories.js';
import {BEDOUIN_STORIES_NAMES} from '../../data/oasis/bedouinStoriesPlaces.js';
import {resetDemoBedouinStories,setDemoBedouinStoriesMoment} from '../../store/slices/oasisJourneySlice.js';
import {BEDOUIN_STORIES_DEMO_MOMENTS} from '../../data/oasis/bedouinStoriesDemo.js';
import {resetDemoBedouinStoriesChecks} from '../../store/slices/demoSlice.js';
import BedouinWeaversMoment from './BedouinWeaversMoment.jsx';
import {freshBedouinWeavers,bedouinWeaversObjective} from '../../data/oasis/bedouinWeavers.js';
import {BEDOUIN_WEAVERS_NAMES} from '../../data/oasis/bedouinWeaversPlaces.js';
import {resetDemoBedouinWeavers,setDemoBedouinWeaversMoment} from '../../store/slices/oasisJourneySlice.js';
import {BEDOUIN_WEAVERS_DEMO_MOMENTS} from '../../data/oasis/bedouinWeaversDemo.js';
import {resetDemoBedouinWeaversChecks} from '../../store/slices/demoSlice.js';
import BedouinHerdsMoment from './BedouinHerdsMoment.jsx';
import {freshBedouinHerds,bedouinHerdsObjective} from '../../data/oasis/bedouinHerds.js';
import {BEDOUIN_HERDS_NAMES} from '../../data/oasis/bedouinHerdsPlaces.js';
import {resetDemoBedouinHerds,setDemoBedouinHerdsMoment} from '../../store/slices/oasisJourneySlice.js';
import {BEDOUIN_HERDS_DEMO_MOMENTS} from '../../data/oasis/bedouinHerdsDemo.js';
import {resetDemoBedouinHerdsChecks} from '../../store/slices/demoSlice.js';
import BedouinWelcomeMoment from './BedouinWelcomeMoment.jsx';
import {bedouinWelcomeObjective} from '../../data/oasis/bedouinWelcome.js';
import {BEDOUIN_WELCOME_NAMES} from '../../data/oasis/bedouinWelcomePlaces.js';
import {resetDemoBedouinWelcome,setDemoBedouinWelcomeMoment} from '../../store/slices/oasisJourneySlice.js';
import {BEDOUIN_WELCOME_DEMO_MOMENTS} from '../../data/oasis/bedouinWelcomeDemo.js';
import {resetDemoBedouinWelcomeChecks} from '../../store/slices/demoSlice.js';
import FarmlandScholarMoment from './FarmlandScholarMoment.jsx';
import {farmlandScholarObjective} from '../../data/oasis/farmlandScholar.js';
import {resetDemoFarmlandScholar} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoFarmlandScholarChecks} from '../../store/slices/demoSlice.js';
import HarvestMoment from './HarvestMoment.jsx';
import {harvestObjective} from '../../data/oasis/harvest.js';
import {HARVEST_NAMES} from '../../data/oasis/harvestPlaces.js';
import {resetDemoHarvest} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoHarvestChecks} from '../../store/slices/demoSlice.js';
import FarmWorkshopsMoment from './FarmWorkshopsMoment.jsx';
import {farmWorkshopsObjective} from '../../data/oasis/farmWorkshops.js';
import {FARM_WORKSHOPS_NAMES} from '../../data/oasis/farmWorkshopsPlaces.js';
import {resetDemoFarmWorkshops} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoFarmWorkshopsChecks} from '../../store/slices/demoSlice.js';
import AnimalCareMoment from './AnimalCareMoment.jsx';
import {animalCareObjective} from '../../data/oasis/animalCare.js';
import {ANIMAL_CARE_NAMES} from '../../data/oasis/animalCarePlaces.js';
import {resetDemoAnimalCare} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoAnimalCareChecks} from '../../store/slices/demoSlice.js';
import OrchardMoment from './OrchardMoment.jsx';
import {orchardObjective} from '../../data/oasis/orchard.js';
import {ORCHARD_NAMES} from '../../data/oasis/orchardPlaces.js';
import {resetDemoOrchard} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoOrchardChecks} from '../../store/slices/demoSlice.js';
import CanalJunctionMoment from './CanalJunctionMoment.jsx';
import {canalObjective} from '../../data/oasis/canalJunction.js';
import {CANAL_NAMES} from '../../data/oasis/canalJunctionPlaces.js';
import {resetDemoCanal} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoCanalChecks} from '../../store/slices/demoSlice.js';
import FarmVillageMoment from './FarmVillageMoment.jsx';
import {farmVillageObjective} from '../../data/oasis/farmVillage.js';
import {FARM_VILLAGE_NAMES} from '../../data/oasis/farmVillagePlaces.js';
import {resetDemoFarmVillage} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoFarmVillageChecks} from '../../store/slices/demoSlice.js';
import MarketplaceScholarMoment from './MarketplaceScholarMoment.jsx';
import {resetDemoMarketScholar} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoMarketScholarChecks} from '../../store/slices/demoSlice.js';
import CouncilMoment from './CouncilMoment.jsx';
import {councilObjective} from '../../data/oasis/council.js';
import {COUNCIL_NAMES} from '../../data/oasis/councilPlaces.js';
import {resetDemoCouncil} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoCouncilChecks} from '../../store/slices/demoSlice.js';
import EveningMoment from './EveningMoment.jsx';
import {eveningObjective} from '../../data/oasis/evening.js';
import {EVENING_NAMES} from '../../data/oasis/eveningPlaces.js';
import {resetDemoEvening} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoEveningChecks} from '../../store/slices/demoSlice.js';
import ExchangeMoment from './ExchangeMoment.jsx';
import {exchangeObjective} from '../../data/oasis/exchange.js';
import {EXCHANGE_NAMES} from '../../data/oasis/exchangePlaces.js';
import {resetDemoExchange} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoExchangeChecks} from '../../store/slices/demoSlice.js';
import MakersMoment from './MakersMoment.jsx';
import {makersObjective} from '../../data/oasis/makers.js';
import {MAKERS_NAMES} from '../../data/oasis/makersPlaces.js';
import {resetDemoMakers} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoMakersChecks} from '../../store/slices/demoSlice.js';
import ProvisionsMoment from './ProvisionsMoment.jsx';
import {provisionsObjective} from '../../data/oasis/provisions.js';
import {PROVISIONS_NAMES} from '../../data/oasis/provisionsPlaces.js';
import {resetDemoProvisions} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoProvisionsChecks} from '../../store/slices/demoSlice.js';
import MarketArrivalMoment from './MarketArrivalMoment.jsx';
import {marketArrivalObjective} from '../../data/oasis/marketArrival.js';
import {MARKET_ARRIVAL_NAMES} from '../../data/oasis/marketArrivalPlaces.js';
import {resetDemoMarketArrival} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoMarketArrivalChecks} from '../../store/slices/demoSlice.js';
import ArchivesMoment from './ArchivesMoment.jsx';
import {archivesObjective} from '../../data/oasis/archives.js';
import {ARCHIVES_NAMES} from '../../data/oasis/archivesPlaces.js';
import {resetDemoArchives,resetDemoLibraryScholar} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoArchivesChecks,resetDemoLibraryScholarChecks} from '../../store/slices/demoSlice.js';
import ObservatoryMoment from './ObservatoryMoment.jsx';
import {observatoryObjective} from '../../data/oasis/observatory.js';
import {OBSERVATORY_NAMES} from '../../data/oasis/observatoryPlaces.js';
import {resetDemoObservatory} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoObservatoryChecks} from '../../store/slices/demoSlice.js';
import ScriptSchoolMoment from './ScriptSchoolMoment.jsx';
import {scriptObjective} from '../../data/oasis/scriptSchool.js';
import {SCRIPT_NAMES} from '../../data/oasis/scriptSchoolPlaces.js';
import {resetDemoScriptSchool} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoScriptChecks} from '../../store/slices/demoSlice.js';
import CatalogueMoment from './CatalogueMoment.jsx';
import {catalogueObjective} from '../../data/oasis/catalogue.js';
import {CATALOGUE_NAMES} from '../../data/oasis/cataloguePlaces.js';
import {resetDemoCatalogue} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoCatalogueChecks} from '../../store/slices/demoSlice.js';
import BindersMoment from './BindersMoment.jsx';
import { bindersObjective } from '../../data/oasis/binders.js';
import { BINDERS_NAMES } from '../../data/oasis/bindersPlaces.js';
import { resetDemoBinders } from '../../store/slices/oasisJourneySlice.js';
import { resetDemoBindersChecks } from '../../store/slices/demoSlice.js';
import LibraryEntranceMoment from './LibraryEntranceMoment.jsx';
import { libraryEntranceObjective } from '../../data/oasis/libraryEntrance.js';
import { resetDemoLibraryEntrance } from '../../store/slices/oasisJourneySlice.js';
import { resetDemoLibraryEntranceChecks } from '../../store/slices/demoSlice.js';
import CampaignMoment from './CampaignMoment.jsx';
import { LIBRARY_ARRIVAL_NAMES } from '../../data/oasis/libraryArrivalPlaces.js';
import { campaignObjective } from '../../data/oasis/campaignJourney.js';
import { resetDemoFirstScholar } from '../../store/slices/oasisJourneySlice.js';
import { resetDemoFirstScholarChecks } from '../../store/slices/demoSlice.js';
import { resetDemoDeparture } from '../../store/slices/oasisJourneySlice.js';
import { resetDemoDepartureChecks } from '../../store/slices/demoSlice.js';
import CaravanMoment from './CaravanMoment.jsx';
import { CARAVAN_PLACE_NAMES } from '../../data/oasis/caravanPlaces.js';
import { CARAVAN_DISTRICT } from '../../data/oasis/caravanCurriculum.js';
import { caravanObjective } from '../../data/oasis/caravan.js';
import { resetDemoCaravan } from '../../store/slices/oasisJourneySlice.js';
import { resetDemoCaravanChecks } from '../../store/slices/demoSlice.js';
import ScholarsMoment from './ScholarsMoment.jsx';
import { SCHOLARS_PLACE_NAMES } from '../../data/oasis/scholarsPlaces.js';
import { SCHOLARS_DISTRICT } from '../../data/oasis/scholarsCurriculum.js';
import { scholarsObjective } from '../../data/oasis/scholars.js';
import { NATIVE_TRIAL_MOMENTS } from '../../data/oasis/districtTrials.js';
import { resetDemoScholars } from '../../store/slices/oasisJourneySlice.js';
import { resetDemoScholarsChecks } from '../../store/slices/demoSlice.js';
import SoukMoment from './SoukMoment.jsx';
import { SOUK_PLACE_NAMES } from '../../data/oasis/soukPlaces.js';
import { soukObjective } from '../../data/oasis/souk.js';
import { resetDemoSouk, finishSoukBake } from '../../store/slices/oasisJourneySlice.js';
import { resetDemoSoukChecks } from '../../store/slices/demoSlice.js';
import SpringMoment from './SpringMoment.jsx';
import { SPRING_PLACE_NAMES } from '../../data/oasis/springPlaces.js';
import { springObjective } from '../../data/oasis/spring.js';
import { resetDemoSpring } from '../../store/slices/oasisJourneySlice.js';
import { resetDemoSpringChecks } from '../../store/slices/demoSlice.js';
import { useEffect, useRef, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Phaser from 'phaser';
import { OpeningScene } from '../../game/scenes/OpeningScene.js';
import { PHRASES, DISTRICT } from '../../../experiments/five/shared/data.js';
import { NATIVE_WORDS as WORDS, NATIVE_LETTERS as LETTERS, nativeLetterFor as letterFor } from '../../data/oasis/roadCurriculum.js';
import { litWord } from '../../../experiments/five/shared/learning.js';
import { IS_DEMO, modeURL } from '../../services/playMode.js';
import {store,persistor,courtyardCampaignStorageGuard} from '../../store/store.js';
import {applySave} from '../../services/applySave.js';
import { DEMO_OPENING_DEFAULT, completeDemoCheck, setDemoOpeningFact, resetDemoOpening, resetDemoOasisChecks, setDemoProfile } from '../../store/slices/demoSlice.js';
import { EventBus } from '../../utils/eventBus.js';
import { EVENTS } from '../../utils/eventBusTypes.js';
import { speakArabic, stopSpeech } from '../../services/ttsService.js';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import OpeningNormalMoment from './OpeningNormalMoment.jsx';
import { createOpeningAudio } from '../../services/openingAudio.js';
import { startOpening, setOpeningSupport, restoreBeforeOpeningImport } from '../../store/slices/openingSlice.js';
import OpeningImport from './OpeningImport.jsx';
import { availableOpeningExperiments } from '../../data/opening/import.js';
import { openingProgress, openingDueWords, WORDS as NORMAL_WORDS } from '../../data/opening/learning.js';
import styles from './OpeningWorld.module.css';
import { OASIS_PLACE_NAMES } from '../../data/oasis/places.js';
import { oasisObjective } from '../../data/oasis/life.js';
import { resetDemoOasisWork, supplyDemoOasisWork } from '../../store/slices/oasisLifeSlice.js';
import { advanceTime, setPaused } from '../../store/slices/timeSlice.js';
import OasisWorkMoment from './OasisWorkMoment.jsx';
import CourtyardCampaignPlayer,{downloadCourtyardFile} from './CourtyardCampaignPlayer.jsx';
import CourtyardCampaignRecovery from './CourtyardCampaignRecovery.jsx';
import VillageMoment from './VillageMoment.jsx';
import GrovesMoment from './GrovesMoment.jsx';
import { GROVE_PLACE_NAMES } from '../../data/oasis/grovePlaces.js';
import { groveObjective, freshGroves } from '../../data/oasis/journey.js';
import { groveProgress, springProgress } from '../../data/opening/learning.js';
import { resetDemoGroves } from '../../store/slices/oasisJourneySlice.js';
import { resetDemoGrovesChecks } from '../../store/slices/demoSlice.js';
import RoadMoment from './RoadMoment.jsx';
import { ROAD_PLACE_NAMES } from '../../data/oasis/roadPlaces.js';
import { roadObjective } from '../../data/oasis/journey.js';
import { resetDemoRoad } from '../../store/slices/oasisJourneySlice.js';
import { resetDemoRoadChecks } from '../../store/slices/demoSlice.js';
import { VILLAGE_PLACE_NAMES } from '../../data/oasis/villagePlaces.js';
import { villageObjective } from '../../data/oasis/villageLife.js';
import { resetDemoVillageVisits } from '../../store/slices/villageLifeSlice.js';
import { resetDemoVillageChecks } from '../../store/slices/demoSlice.js';

const knownPlaceNames = { palaceEndingRoom:"The assembled manuscript room", ...PALACE_SCHOLAR_REGISTRATION_NAMES, ...PALACE_AUDIENCE_NAMES, ...PALACE_COUNCIL_NAMES, ...COASTAL_ARRIVAL_NAMES, ...MOUNTAIN_SCHOLAR_NAMES, ...MOUNTAIN_PASS_NAMES, ...MOUNTAIN_SHELTER_NAMES, ...MOUNTAIN_WEATHER_NAMES, ...MOUNTAIN_HEARTH_NAMES, ...MOUNTAIN_HEALER_NAMES, ...MOUNTAIN_ARRIVAL_NAMES, ...BEDOUIN_DEPARTURE_NAMES, ...BEDOUIN_STARS_NAMES, ...BEDOUIN_STORIES_NAMES, ...BEDOUIN_WEAVERS_NAMES, ...BEDOUIN_HERDS_NAMES, ...BEDOUIN_WELCOME_NAMES, bedroom: 'Your room', downstairs: 'Downstairs with Mum', village: 'Palm Village', bakery: "Fatima's bakery", ...OASIS_PLACE_NAMES, ...VILLAGE_PLACE_NAMES, ...ROAD_PLACE_NAMES, ...GROVE_PLACE_NAMES, ...SPRING_PLACE_NAMES, ...SOUK_PLACE_NAMES, ...SCHOLARS_PLACE_NAMES, ...CARAVAN_PLACE_NAMES, ...FARM_VILLAGE_NAMES,...CANAL_NAMES,...ORCHARD_NAMES,...ANIMAL_CARE_NAMES,...FARM_WORKSHOPS_NAMES,...HARVEST_NAMES,...COUNCIL_NAMES,...EVENING_NAMES,...EXCHANGE_NAMES,...MAKERS_NAMES,...PROVISIONS_NAMES,...MARKET_ARRIVAL_NAMES,...ARCHIVES_NAMES,...OBSERVATORY_NAMES,...SCRIPT_NAMES,...CATALOGUE_NAMES,...BINDERS_NAMES,...LIBRARY_ARRIVAL_NAMES };
const names=Object.fromEntries(Object.entries(OPENING_PLACEMENTS.maps).map(([id,map])=>[id,knownPlaceNames[id]||map.name||id]));
export default function OpeningWorld({ campaignMenuOpen = false, onCampaignMenu = null } = {}) {
  const mount = useRef(null), game = useRef(null), guidance=useRef(null), controllerRoot=useRef(null);
  const dispatch = useDispatch();
  const profile = useSelector((state) => IS_DEMO ? state.demo.profile : state.opening.profile);
  const opening = useSelector((state) => IS_DEMO ? state.demo.opening || DEMO_OPENING_DEFAULT : state.opening);
  const checks = useSelector((state) => state.demo.completedChecks);
  const life = useSelector((state) => state.oasisLife);
  const villageLife = useSelector((state) => state.villageLife);
  const journey = useSelector((state) => state.oasisJourney);
  const [running, setRunning] = useState(false);
  const minute = useSelector((state) => state.time.totalGameMinutes);
  useEffect(() => { if(journey.souk?.bake==='baking') dispatch(finishSoukBake(minute)); },[minute,journey.souk?.bake,dispatch]);
  const paused = useSelector((state) => state.time.isPaused);
  const [moment, setMoment] = useState(null), [letter, setLetter] = useState(null);
  const [tools, setTools] = useState(false), [destination, setDestination] = useState('bedroom');
  const [storiesMoment,setStoriesMoment]=useState('plan');
  const [arrivalMoment,setArrivalMoment]=useState('welcome'),[arrivalSituation,setArrivalSituation]=useState('heat');
  const [coastalBoatyardMoment,setCoastalBoatyardMoment]=useState('welcome-talk'),[coastalBoatyardVariant,setCoastalBoatyardVariant]=useState('two-piece');
  const [coastalArrivalMoment,setCoastalArrivalMoment]=useState('welcome'),[coastalArrivalVariant,setCoastalArrivalVariant]=useState('warehouse-first');
  const [passMoment,setPassMoment]=useState('welcome'),[passVariant,setPassVariant]=useState('wrong-time'),[passRoute,setPassRoute]=useState('shelter-first'),[passWeather,setPassWeather]=useState('east-wet'),[passNeeds,setPassNeeds]=useState('sami-quiet');
  const [shelterMoment,setShelterMoment]=useState('welcome'),[shelterVariant,setShelterVariant]=useState('sami-quiet'),[shelterOrder,setShelterOrder]=useState('cloth-first');
  const [weatherMoment,setWeatherMoment]=useState('welcome'),[weatherVariant,setWeatherVariant]=useState('east-wet'),[weatherOrder,setWeatherOrder]=useState('messenger-first');
  const [hearthMoment,setHearthMoment]=useState('welcome'),[hearthVariant,setHearthVariant]=useState('breakfast'),[hearthOrder,setHearthOrder]=useState('cook-first');
  const [healerMoment,setHealerMoment]=useState('welcome'),[healerVariant,setHealerVariant]=useState('inside'),[healerOrder,setHealerOrder]=useState('chair-first');
  const [departureMoment,setDepartureMoment]=useState('plan'),[departureOrder,setDepartureOrder]=useState('blue'),[departureLandmark,setDepartureLandmark]=useState('valley');
  const [starsMoment,setStarsMoment]=useState('plan'),[starsRoute,setStarsRoute]=useState('outward');
  const [weaversMoment,setWeaversMoment]=useState('order'),[weaversOrder,setWeaversOrder]=useState('stripes');
  const [herdsMoment,setHerdsMoment]=useState('gate'),[herdsGroup,setHerdsGroup]=useState('tree');
  const [campMoment,setCampMoment]=useState('arrival'),[campGuest,setCampGuest]=useState('rania');
  const [error, setError] = useState(null), [ready, setReady] = useState(false);
  const [imports, setImports] = useState(false), [hasOriginal] = useState(() => !IS_DEMO && availableOpeningExperiments().length > 0);
  const [courtyardImport,setCourtyardImport]=useState(false);
  const getCourtyardScene=useCallback(()=>game.current?.scene.getScene('OpeningScene'),[]);
  const beforeCourtyardRoute=useCallback(()=>{setMoment(null);setTools(false);setLetter(null);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'close'});},[]);
  const audio = useRef(null); audio.current ??= createOpeningAudio();
  useEffect(() => {
    if (!IS_DEMO) dispatch(startOpening());
    const interacted = (target) => { campaignCompleteControllerMenuHoldWorld(); audio.current.setDestination(target.activity==='focus-journeys'?'focusJourneys':postStoryDestination(target.map)?.key||null); setMoment(target); setLetter(target.demoLetter ?? null); };
    const loaded = () => { setReady(true); const trial=store.getState().opening.trial; if (!IS_DEMO && trial?.status === 'active') { campaignCompleteControllerMenuHoldWorld(); setMoment(NATIVE_TRIAL_MOMENTS[trial.district || 'village'] || NATIVE_TRIAL_MOMENTS.village); } };
    const failed = ({ message }) => setError(message);
    EventBus.on(EVENTS.OPENING_INTERACT, interacted);
    EventBus.on(EVENTS.OPENING_READY, loaded);
    EventBus.on(EVENTS.OPENING_LOAD_FAILED, failed);
    let instance=null,closed=false;
    const lifecycle=createWorldStreamingLifecycle({
      createGame:()=>new Phaser.Game({ type: Phaser.AUTO, parent: mount.current, width: window.innerWidth, height: window.innerHeight,
      pixelArt: true, antialias: false, roundPixels: true, render: { pixelArt: true, antialias: false, roundPixels: true },
      scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.NO_CENTER }, input: { gamepad: true }, scene: [OpeningScene], audio: { noAudio: true } }),disposeGame:worldStreamingDisposeOpeningGame,stopMedia:()=>{stopSpeech();audio.current.stop();},
      onGame:value=>{const prior=instance;instance=value;game.current=value;if(import.meta.env.DEV&&value)window.__OPENING_GAME__=value;if(!value&&window.__OPENING_GAME__===prior)delete window.__OPENING_GAME__;},
      onFailure:failure=>{if(!closed)setError(failure.message);}
    });
    return()=>{closed=true;EventBus.off(EVENTS.OPENING_INTERACT,interacted);EventBus.off(EVENTS.OPENING_READY,loaded);EventBus.off(EVENTS.OPENING_LOAD_FAILED,failed);lifecycle.dispose().catch(failure=>{window.__CAMPAIGN_STREAMING_DISPOSAL_ERROR__=failure.message;});};
  }, []);
  useEffect(() => {
    if (campaignMenuOpen) { stopSpeech(); audio.current.stop(); }
    EventBus.emit(EVENTS.OPENING_COMMAND, { command: moment || tools || campaignMenuOpen ? 'freeze' : 'close' });
  }, [moment, tools, campaignMenuOpen]);
  const facts = opening.facts || {};
  const close = () => {
    stopSpeech();
    audio.current.stop();
    if (moment?.deferredWarp) EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', map: moment.warp.to, position: { x: moment.warp.x, y: moment.warp.y, dir: moment.warp.dir } });
    setMoment(null); setLetter(null);
  };
  const fact = (id) => { dispatch(setDemoOpeningFact(id)); dispatch(completeDemoCheck(`opening:story:${id}`)); };
  const returnToWorld = async () => { if (onCampaignMenu) { close(); setTools(false); if(error||!ready)onCampaignMenu(); return; } await persistor.flush(); window.location.assign(modeURL(IS_DEMO ? 'demo' : 'normal', 'game')); };
  const beginBread = () => { setLetter(profile === 'beginner' ? 0 : 3); };
  const takeBread = () => { if (!facts.delivered) { fact('errand'); fact('bread'); } close(); };
  const speak = (ar) => { speakArabic(ar).catch(() => {}); };
  let body = null;
  if (moment?.activity) body = moment.activity==='complete-story-connection' ? <CampaignCompleteStoryConnectionMoment key={moment.id+':'+moment.map} moment={moment} audio={audio.current} demo={IS_DEMO} onClose={close} physical={()=>storyConnectionPhysical(game.current?.scene.getScene('OpeningScene'),store.getState(),{demo:IS_DEMO})} onGuide={target=>{close();const scene=game.current?.scene.getScene('OpeningScene');if(scene?.map?.id===target.map){if(target.partyReturn){scene.storyConnectionParty?.requestReturn(target.partyReturn);return;}scene.tap(target.x,target.y);}else setMoment({id:'story-location',map:opening.map,gateMessage:'Return to '+target.mapName+' and meet '+target.name+'. Travel and story progress remain separate.'});}}/> : moment.activity==='profession-depth' ? <ProfessionDepthCompletePreviewMoment key={moment.professionDepthPath+':'+moment.map} store={store} demo={IS_DEMO} moment={moment} audio={audio.current} physical={()=>professionDepthCompletePreviewPhysical(game.current?.scene.getScene('OpeningScene'),store.getState())} onClose={close} onGuide={path=>{close();EventBus.emit(EVENTS.OPENING_COMMAND,{command:'profession-depth-guide',path});}}/> : moment.activity==='focus-journeys' ? <FocusJourneysCompletePreviewMoment key={moment.id+':'+moment.map} moment={moment} audio={audio.current} scene={()=>game.current?.scene.getScene('OpeningScene')} onClose={close}/> : postStoryDestination(moment.map) ? <PostStoryCompletePreviewMoment key={moment.id+':'+moment.map} moment={moment} audio={audio.current} scene={()=>game.current?.scene.getScene('OpeningScene')} onClose={close}/> : moment.activity.startsWith('palace-ending') ? <PalaceEndingRegistrationPlayerMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} physical={()=>{const scene=game.current?.scene.getScene('OpeningScene');return document.hidden||!scene||scene.map?.id!==moment.map?null:coastalPlayerIntegrationPhysical(scene);}}/> : coastalPlayerIntegrationScreen(moment.activity) ? <CoastalPlayerIntegrationMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} physical={()=>{const scene=game.current?.scene.getScene('OpeningScene');return document.hidden||!scene||scene.map?.id!==moment.map?null:coastalPlayerIntegrationPhysical(scene);}}/> : moment.activity.startsWith('coastal-boatyard-') ? <CoastalBoatyardPlayerMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} physical={()=>{const scene=game.current?.scene.getScene('OpeningScene');return document.hidden||!scene||scene.map?.id!==moment.map?null:coastalBoatyardPhysicalSnapshot(scene);}} /> : moment.activity.startsWith('coastal-arrival-') ? <CoastalArrivalConnectedMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} physical={()=>{const scene=game.current?.scene.getScene('OpeningScene');return {halted:document.hidden||!scene||scene.map?.id!==moment.map,playerTarget:scene?.walker?.motion?{map:scene.map.id,...scene.walker.motion.to}:null};}} /> : moment.activity.startsWith('mountain-scholar') ? <MountainScholarMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('pass-') ? <MountainPassMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('shelter-') ? <MountainShelterMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('weather-') ? <MountainWeatherMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('hearth-') ? <MountainHearthMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('healer-') ? <MountainHealerMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('ridge-arrival-') ? <MountainArrivalMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity==='camp-master' ? <BedouinScholarMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('camp-departure-') ? <BedouinDepartureMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('camp-stars-') ? <BedouinStarsMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('camp-stories-') ? <BedouinStoriesMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('camp-weavers-') ? <BedouinWeaversMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('camp-herds-') ? <BedouinHerdsMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('camp-welcome-') ? <BedouinWelcomeMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity==='farmland-scholar' ? <FarmlandScholarMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('harvest-') ? <HarvestMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('farm-workshops-') ? <FarmWorkshopsMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('animal-care-') ? <AnimalCareMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('orchard-') ? <OrchardMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('canal-') ? <CanalJunctionMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('farm-village-') ? <FarmVillageMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity==='market-scholar' ? <MarketplaceScholarMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('council-') ? <CouncilMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('evening-') ? <EveningMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('exchange-') ? <ExchangeMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('makers-') ? <MakersMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('provision-') ? <ProvisionsMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('market-') ? <MarketArrivalMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('archives-') ? <ArchivesMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('observatory-') ? <ObservatoryMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('script-') ? <ScriptSchoolMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('catalogue-') ? <CatalogueMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('binders-') ? <BindersMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('library-') ? <LibraryEntranceMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('campaign-') ? <CampaignMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('caravan-') ? <CaravanMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('scholars-') ? <ScholarsMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('souk-') ? <SoukMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('spring-') ? <SpringMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('grove-') ? <GrovesMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('road-') ? <RoadMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : <VillageMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} />;
  if (moment?.work) body = <OasisWorkMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} />;
  if (moment && !IS_DEMO && !moment.work && !moment.activity) body = <OpeningNormalMoment key={`${moment.id}:${moment.letterIndex ?? ''}`} moment={moment} audio={audio.current} onClose={close} />;
  if (moment && IS_DEMO && !moment.work && !moment.activity) {
    if (letter !== null) {
      const step = LETTERS[letter];
      const id = letter < 3 ? 'khubz' : step.word;
      const g = journey.groves || freshGroves();
  const journal = (g.request || g.ring !== 'missing') && <><h3>Your journal</h3><p>Jaddah’s ring: {g.ring === 'returned' ? 'Returned to her home.' : g.ring === 'carried' ? 'Found. Bring it to Jaddah at home.' : 'Look on the resting table on the sheltered path west of the date farm.'}</p></>;
  const next = () => { if (letter < 2) setLetter(letter + 1); else if (letter >= 3) close(); else { setLetter(null); setMoment({ ...moment, breadReady: true }); } };
      body = <>
        <h2>{letter < 3 ? 'Fatima shows one letter' : 'One new letter in this word'}</h2>
        <p className={styles.arabic} lang="ar" dir="rtl" dangerouslySetInnerHTML={{ __html: litWord(WORDS[id].ar, step.letter) }} />
        <p>{step.tip}</p><button onClick={() => speak(WORDS[id].ar)}>Hear the complete word</button>
        <DemoCheckActions key={`letter:${letter}`} checkId={`opening:letter:${step.letter}`} answer={`${step.letter}: ${step.name}`}
          onContinue={next} onSkip={next} />
      </>;
    } else if (moment.id === 'umm') {
      body = facts.delivered ? <><h2>Mum</h2><p>The bread is on the breakfast table. Look at the sign in your room, then find Noor and Shaykh Tariq outside.</p><button onClick={close}>Continue</button></>
        : facts.bread ? <><h2>Mum</h2><p>You brought the bread home. Breakfast is ready.</p><button onClick={() => { fact('delivered'); close(); }}>Give Mum the bread</button></>
        : <><h2>Mum</h2><p>Good morning, Amal. Would you bring a loaf from Fatima's bakery? The front door is the mat at the bottom of this room.</p><button onClick={() => { fact('errand'); close(); }}>I'll bring the bread</button></>;
    } else if (moment.id === 'fatima' || moment.map === 'bakery' && ['counter', 'loaves', 'rack'].includes(moment.id)) {
      body = moment.breadReady || facts.bread ? <><h2>Fatima</h2><p className={styles.arabic} lang="ar" dir="rtl">{PHRASES.hadhaKhubz.ar}</p><p>{PHRASES.hadhaKhubz.en}</p><button onClick={() => speak(PHRASES.hadhaKhubz.ar)}>Hear Fatima</button><button onClick={takeBread}>{facts.delivered ? 'Continue' : 'Take the bread home'}</button></>
        : <><h2>Fatima</h2><p className={styles.arabic} lang="ar" dir="rtl">{PHRASES.maadha.ar}</p>{profile !== 'reader' && <p>{PHRASES.maadha.en}</p>}
          <button onClick={() => speak(PHRASES.maadha.ar)}>Hear Fatima</button>
          {profile === 'beginner' ? <button onClick={beginBread}>Show me the word for bread</button> : <>
            <p className={styles.arabic} lang="ar" dir="rtl">{PHRASES.wantBread.ar}</p>{profile === 'letters' && <><p>{PHRASES.wantBread.en}</p><p>{PHRASES.wantBread.tr}</p></>}
            <DemoCheckActions checkId="opening:bread-request" answer={`${PHRASES.wantBread.ar}: ${PHRASES.wantBread.en}`} onContinue={() => setMoment({ ...moment, breadReady: true })} onSkip={() => setMoment({ ...moment, breadReady: true })} />
          </>}
        </>;
    } else if (moment.id === 'tariq' || moment.exit) {
      body = <><h2>Shaykh Tariq</h2><p>{facts.roadOpen ? 'The road is open. You can return to the campaign.' : 'This is the village trial. In normal play, it needs all sixteen words taught, 97% strong and a perfect trial.'}</p>
        <DemoCheckActions checkId="opening:trial" answer={DISTRICT.words.map((id) => WORDS[id].ar).join('، ')}
          onContinue={() => { fact('roadOpen'); close(); }} onSkip={() => { fact('roadOpen'); close(); }}
          onCompleteTrial={() => { fact('roadOpen'); close(); }} />
        {facts.roadOpen && <button onClick={returnToWorld}>Continue to the campaign</button>}
      </>;
    } else if (moment.id === 'mumsign') {
      body = <><h2>Mum's sign</h2><p className={styles.arabic} lang="ar" dir="rtl">{PHRASES.bayti.ar}</p>
        <DemoCheckActions checkId="opening:sign" answer={PHRASES.bayti.en} onContinue={close} onSkip={close} />
      </>;
    } else {
      const word = WORDS[moment.word || moment.teach];
      const introduced = Object.fromEntries(LETTERS.filter((step) => checks[`opening:letter:${step.letter}`] || checks[`road:letter:${step.letter}`] || checks[`groves:letter:${step.letter}`] || checks[`spring:letter:${step.letter}`]).map((step) => [step.letter, true]));
      const nextLetter = WORDS[moment.word] ? letterFor(moment.word, introduced) : null;
      const letterIndex = nextLetter ? LETTERS.indexOf(nextLetter) : -1;
      body = <><h2>{moment.name || word?.en || 'Look closely'}</h2><p>{moment.locked || moment.look || (moment.id === 'noor' ? 'Noor has raisins on the stall beside her.' : 'Someone from the village. Their fuller story is still being connected.')}</p>
        {word && <><p className={styles.arabic} lang="ar" dir="rtl">{word.ar}</p>{profile !== 'reader' && <p>{word.tr}</p>}<button onClick={() => speak(word.ar)}>Hear the word</button>
          {profile === 'beginner' && letterIndex >= 3 && <button onClick={() => setLetter(letterIndex)}>Look at one new letter</button>}
          <DemoCheckActions key={moment.id} checkId={`opening:word:${moment.word || moment.teach}`} answer={word.en} onContinue={close} onSkip={close} />
        </>}
        {!word && <button onClick={close}>Continue</button>}
      </>;
    }
  }
  const progress = !IS_DEMO && openingProgress(opening);
  const g = journey.groves || freshGroves();
  const journal = (g.request || g.ring !== 'missing') && <><h3>Your journal</h3><p>Jaddah’s ring: {g.ring === 'returned' ? 'Returned to her home.' : g.ring === 'carried' ? 'Found. Bring it to Jaddah at home.' : 'Look on the resting table on the sheltered path west of the date farm.'}</p></>;
  const next = COASTAL_PLAYER_INTEGRATION_DISTRICTS.find(d=>d.ids[opening.map])?.objective?.(journey[COASTAL_PLAYER_INTEGRATION_DISTRICTS.find(d=>d.ids[opening.map]).id]||COASTAL_PLAYER_INTEGRATION_DISTRICTS.find(d=>d.ids[opening.map]).fresh()) || (COASTAL_BOATYARD_NAMES[opening.map]?(facts.coastalBoatyardPassed?'Marwan remembers the repaired hull, measured sail and retained old account. Revisit the people and accounts, or return through the harbour passage.':coastalBoatyardObjective(journey.coastalBoatyard||freshCoastalBoatyard())):null) || (COASTAL_ARRIVAL_NAMES[opening.map]?(facts.coastalArrivalPassed?'Amin remembers the arrival and both completed deliveries. Revisit the people and retained accounts, or return through Adila’s Mountain room.':coastalArrivalObjective(journey.coastalArrival||freshCoastalArrival())):null) || mountainScholarObjective(opening.map,journey.campaign,facts) || (MOUNTAIN_PASS_NAMES[opening.map]?(facts.mountainPassPassed?'Nabil remembers the three checked stops, retained retelling and conditional plan. Revisit the people and four accounts, enter the manuscript room at the east side of the onward landing to meet Adila, or return to Shelter Workshop.':mountainPassObjective(journey.mountainPass||freshMountainPass())):null) || (MOUNTAIN_SHELTER_NAMES[opening.map]?(facts.mountainShelterPassed?'Basim remembers both inspected places and tomorrow’s promise. Follow the lower eastern path to Pass Departure, revisit the people and supported accounts, or return along the Weather path.':mountainShelterObjective(journey.mountainShelter||freshMountainShelter())):null) || (MOUNTAIN_WEATHER_NAMES[opening.map]?(facts.mountainWeatherPassed?'Nadir remembers your Weather words and covered-route agreement. Follow the lower eastern path to Shelter Workshop, revisit the observations and record room, or return to Hearth’s eastern terrace.':mountainWeatherObjective(journey.mountainWeather||freshMountainWeather())):null) || (MOUNTAIN_HEARTH_NAMES[opening.map]?(facts.mountainHearthPassed?'Nayla remembers your Hearth words. Follow the eastern terrace path to Weather Ridge, revisit the households, or return to the waiting court.':mountainHearthObjective(journey.mountainHearth||freshMountainHearth())):null) || (MOUNTAIN_HEALER_NAMES[opening.map]?(facts.mountainHealerPassed?'Anwar remembers your Court words. Follow the eastern Hearth path to the shared kitchen, revisit the visitors, or return along the ridge path.':mountainHealerObjective(journey.mountainHealer||freshMountainHealer())):null) || (MOUNTAIN_ARRIVAL_NAMES[opening.map]?(facts.mountainArrivalPassed?'Mahir remembers your Arrival words. Revisit the lodge, lookout and resting place, or return along the Camp road.':mountainArrivalObjective(journey.mountainArrival||freshMountainArrival())):null) || bedouinScholarObjective(opening.map,journey.campaign,facts) || (BEDOUIN_DEPARTURE_NAMES[opening.map]?bedouinDepartureObjective(journey.campDeparture||freshBedouinDeparture()):null) || bedouinStarsObjective(opening.map,journey.campStars||freshBedouinStars(),facts) || bedouinStoriesObjective(opening.map,journey.campStories||freshBedouinStories(),facts) || bedouinWeaversObjective(opening.map,journey.campWeavers||freshBedouinWeavers(),facts) || bedouinHerdsObjective(opening.map,journey.campHerds||freshBedouinHerds(),facts) || bedouinWelcomeObjective(opening.map,journey.campWelcome,facts) || farmlandScholarObjective(opening.map,journey.campaign,facts) || harvestObjective(opening.map,journey.harvest,facts) || farmWorkshopsObjective(opening.map,journey.farmWorkshops,facts) || animalCareObjective(opening.map,journey.animalCare,facts) || orchardObjective(opening.map,journey.orchard,facts) || canalObjective(opening.map,journey.water,facts) || farmVillageObjective(opening.map,journey.farmVillage,facts) || councilObjective(opening.map,journey.council,facts,journey.campaign) || eveningObjective(opening.map,journey.evening,facts) || exchangeObjective(opening.map,journey.exchange,facts) || makersObjective(opening.map,journey.makers,facts) || provisionsObjective(opening.map,journey.provisions,facts) || marketArrivalObjective(opening.map,journey.marketArrival,facts) || archivesObjective(opening.map,journey.archives,facts,journey.campaign) || observatoryObjective(opening.map,journey.observatory) || scriptObjective(opening.map,journey.scriptSchool) || catalogueObjective(opening.map,journey.catalogue) || bindersObjective(opening.map,journey.binders) || libraryEntranceObjective(opening.map,journey.libraryEntrance) || campaignObjective(opening.map,journey.campaign,facts) || caravanObjective(opening.map,journey.caravan) || scholarsObjective(opening.map,journey.scholars) || soukObjective(opening.map, journey.souk) || springObjective(opening.map, journey.spring) || groveObjective(opening.map, journey, life.town) || roadObjective(opening.map, journey) || villageObjective(opening.map, villageLife, life.town, life.deliveryMinute) || (['backlanes', 'groveentry', 'grovechannel'].includes(opening.map) ? oasisObjective(life.town, IS_DEMO || facts.roadOpen)
    : !facts.errand ? 'Go downstairs and talk to Mum.' : !facts.bread ? "Find Fatima's bakery, east of your home." : !facts.delivered ? 'Carry the bread home to Mum.' : facts.roadOpen ? 'Visit the workyard on the eastern path, or follow the northern road into the groves.'
    : !IS_DEMO && profile === 'beginner' && !opening.letters['ي'] ? "Visit Noor's raisin stall beside your home." : !IS_DEMO && progress.taught < progress.total ? 'Explore the village words, then meet Tariq at the northern road.'
      : !IS_DEMO && !progress.ready ? 'Let the words return for review, then meet Tariq at the northern road.' : 'Talk to Shaykh Tariq at the northern road.');
  useEffect(()=>{
    const card=guidance.current;if(!card||!game.current)return;
    const measure=()=>{const scene=game.current?.scene.getScene('OpeningScene');if(scene)scene.guidanceInsetBottom=Math.ceil(window.innerHeight-card.getBoundingClientRect().top+12);};
    measure();const observer=new ResizeObserver(measure);observer.observe(card);
    return()=>observer.disconnect();
  },[next,moment,tools,ready]);
  return <main ref={controllerRoot} className={styles.world}>
    <CampaignCompleteControllerMenu id="opening-world" priority={50} rootRef={controllerRoot} scopeSelector={moment&&!tools?'[role="dialog"][aria-label="Opening moment"]':error||!ready?'[data-campaign-controller-loading]':null} active={Boolean(moment||tools||campaignMenuOpen||error||!ready)} boundaryKey={(tools?'tools':moment?.id||'world')+':'+Boolean(campaignMenuOpen)} onCancel={tools?()=>setTools(false):moment?close:null} onMenu={!moment&&!tools&&ready&&!error?onCampaignMenu:null} onTools={!moment&&!tools&&ready&&!error&&(IS_DEMO||hasOriginal||Object.values(opening.words).some(word=>word.heardAt))?()=>setTools(true):null}/>
    {onCampaignMenu && <button className="campaign-complete-menu-trigger" onClick={onCampaignMenu}>Menu</button>}
    <div ref={mount} className={styles.canvas} aria-label="Opening world" />
    {(IS_DEMO || hasOriginal || Object.values(opening.words).some((word) => word.heardAt)) && <button className={styles.toolsButton} disabled={!ready||Boolean(error)} onClick={() => setTools(true)}>{IS_DEMO ? 'Explore the opening' : 'Word book'}</button>}
    {!moment && !tools && <div ref={guidance} data-opening-guide className={styles.nextAction}><span>{next}</span><div className={styles.movementControls}>{journey.road.introduced && !['bedroom', 'downstairs', 'bakery', 'salmahome', 'noorhome', 'hassanhome', 'farmerhut', 'datestore', 'caveentry', 'cavepool', 'spiceshop', 'weaverworkshop', 'smithworkshop', 'soukbakery', 'travellersinn', 'kuttab', 'ibrahimlibrary', 'scholarhome'].includes(opening.map) && <button aria-pressed={running} onClick={() => { setRunning(!running); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'run' }); }}>{running ? 'Walk' : 'Run'}</button>}<button onClick={() => EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'talk' })}>Look or talk</button></div></div>}
    <CourtyardCampaignRecovery storageGuard={courtyardCampaignStorageGuard} mode={IS_DEMO?'demo':'normal'} onRestore={applySave} downloadFile={downloadCourtyardFile}/>
    {(!ready || error) && <div className={styles.loading} role="status" data-campaign-controller-loading><p>{error || 'Opening the village...'}</p><button onClick={returnToWorld}>Return to the campaign</button></div>}

    {tools && !IS_DEMO && <section className={styles.tools} role="dialog" aria-label="Opening word book">
      <button className={styles.close} onClick={() => setTools(false)}>Close</button>
      <h2>Your words</h2><details><summary>Travel and optional stories</summary><PostStoryCompletePreviewTravel onClose={()=>{close();setTools(false);}}/><FocusJourneysCompletePreviewTravel onTravel={pose=>{close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...pose});}}/></details>{journal}<button onClick={()=>{setTools(false);setMoment({id:'story-journal',activity:'complete-story-connection',map:opening.map});}}>Stories and travelling company</button><SpringJournal spring={journey.spring} /><SoukJournal souk={journey.souk} /><ScholarsJournal scholars={journey.scholars} /><CaravanJournal route={journey.caravan} />{Boolean(journey.campaign?.met.length||journey.campaign?.pages.length||IS_DEMO)&&<button onClick={()=>{setTools(false);setMoment({id:"manuscript-collection",activity:"campaign-worlds",map:opening.map});}}>View the eight-page journey</button>}<p>Village trial: {progress.taught} of 16 taught. {progress.strong} strong in independent review.</p>
      {facts.roadOpen && <p>Spring trial: {springProgress(opening).taught} of 20 taught. {springProgress(opening).strong} strong in independent review.</p>}
      {facts.roadOpen && <p>Groves trial: {groveProgress(opening).taught} of 20 taught. {groveProgress(opening).strong} strong in independent review.</p>}
      {facts.soukPassed && <p>Quarter trial: {openingProgress(opening,Date.now(),SCHOLARS_DISTRICT).taught} of 20 taught. {openingProgress(opening,Date.now(),SCHOLARS_DISTRICT).strong} strong in independent review.</p>}
      {facts.scholarsPassed&&<p>Caravan trial: {openingProgress(opening,Date.now(),CARAVAN_DISTRICT).taught} of 24 taught. {openingProgress(opening,Date.now(),CARAVAN_DISTRICT).strong} strong in independent review.</p>}
      <label><input type="checkbox" checked={opening.showSupport} onChange={(event) => dispatch(setOpeningSupport(event.target.checked))} /> Show pronunciation support</label>
      <div className={styles.wordList}>{Object.entries(opening.words).filter(([, word]) => word.heardAt).map(([id, word]) => <div key={id}>
        <span lang="ar" dir="rtl">{NORMAL_WORDS[id]?.ar}</span><span>{NORMAL_WORDS[id]?.en}</span><span>{word.taughtAt ? 'Taught' : 'Heard'}</span>
        <button onClick={() => { setTools(false); setMoment({ id: `book:${id}`, word: id, map: opening.map, review: false }); }}>Look and practise</button>
        {word.taughtAt && <button onClick={() => { setTools(false); setMoment({ id: `review:${id}`, word: id, map: opening.map, review: true }); }}>Practise from memory</button>}
      </div>)}</div>
      <p>{openingDueWords(opening).length ? 'Some words are ready to recall.' : 'Walk and explore. A word will return when it is ready for review.'}</p>
      <button onClick={() => setImports(!imports)}>Bring over an original opening</button>
      {imports && <OpeningImport onImported={() => { setImports(false); setTools(false); setMoment(null); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', map: store.getState().opening.map, position: store.getState().opening.position }); }} />}
      {opening.importBackup && <button onClick={() => { dispatch(restoreBeforeOpeningImport()); setTools(false); setMoment(null); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', map: store.getState().opening.map, position: store.getState().opening.position }); }}>Restore opening from before import</button>}
      {facts.delivered && <button onClick={() => setCourtyardImport(!courtyardImport)}>Courtyard: compare, copy or keep</button>}


      <button onClick={returnToWorld}>Back to the world</button>
    </section>}
    {tools && IS_DEMO && <section className={styles.tools} role="dialog" aria-label="Opening exploration controls">
      <h2>Opening demo</h2><details><summary>Travel and optional stories</summary><PostStoryCompletePreviewTravel onClose={()=>{close();setTools(false);}}/><FocusJourneysCompletePreviewTravel onTravel={pose=>{close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...pose});}}/></details>{journal}<button onClick={()=>{setTools(false);setMoment({id:'story-journal',activity:'complete-story-connection',map:opening.map});}}>Stories and travelling company</button><SpringJournal spring={journey.spring} /><SoukJournal souk={journey.souk} /><ScholarsJournal scholars={journey.scholars} /><CaravanJournal route={journey.caravan} />{Boolean(journey.campaign?.met.length||journey.campaign?.pages.length||IS_DEMO)&&<button onClick={()=>{setTools(false);setMoment({id:"manuscript-collection",activity:"campaign-worlds",map:opening.map});}}>View the eight-page journey</button>}<p>Explore the connected village, neighbour homes, pond, Groves, Spring, Souk and Scholars’ Quarter and Caravan Road, plus the Library entrance, Binders’ Lane, Catalogue, Script School, Observatory and Archives districts, with a separate demo save. Choose any built place, or enter a story moment below. Your normal journey stays separate.</p>
      <label>Opening place <select aria-label="Opening place" value={destination} onChange={(event) => setDestination(event.target.value)}>{Object.entries(names).map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></label>
      <button onClick={() => { close(); setTools(false); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', map: destination }); }}>Travel</button>
      <button onClick={()=>{dispatch(resetDemoMountainScholar());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...MOUNTAIN_SCHOLAR_POSE});}}>Enter Mountain scholar</button>
      <button onClick={()=>{dispatch(resetDemoMountainScholar());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...MOUNTAIN_SCHOLAR_POSE});}}>Reset Mountain scholar</button>
      <fieldset><legend>Palace ending demo moments</legend>{Object.entries(PALACE_ENDING_DEMO_MOMENTS).map(([chapter,p])=><button key={chapter} onClick={()=>{const pose=palaceEndingRegistrationDemoPose(chapter);if(!pose)return;dispatch(setDemoPalaceEndingRegistrationMoment(chapter));dispatch(resetDemoPalaceEndingRegistrationChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...pose});}}>Palace ending {p.title}</button>)}<button onClick={()=>{dispatch(resetDemoPalaceEndingRegistration());dispatch(resetDemoPalaceEndingRegistrationChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'palaceScholarRoom'});}}>Reset Palace ending</button></fieldset>
      {COASTAL_PLAYER_INTEGRATION_DISTRICTS.map(d=><fieldset key={d.id}><legend>{d.trial.label} demo moments</legend><select aria-label={d.id+' variant'} id={d.id+'-variant'}>{(d.id==='coastalTravel'?['court-first','home-first']:d.id==='coastalIslets'?['watch-route','fisher-route']:d.id==='coastalDeliveries'?['cord-relay','wrapper-relay']:d.id==='coastalVoyage'?['office-first','cabin-first']:d.id==='palaceArrival'?['library-first','garden-first']:d.id==='palaceChancery'?['morning-to-evening','evening-to-morning']:d.id==='palaceGallery'?['book-to-line','line-to-book']:d.id==='palaceGardens'?['east-work','west-work']:d.id==='palaceCouncil'?['one-window','two-windows']:d.id==='palaceAudience'?['reversed-order','overclaimed-ending']:['default']).map(v=><option key={v}>{v}</option>)}</select>{Object.entries(d.chapters).map(([chapter,p])=><button key={chapter} onClick={()=>{const variant=document.getElementById(d.id+'-variant')?.value,pose=d.demoPose(chapter,variant);if(!pose)return;dispatch(setDemoCoastalPlayerIntegrationMoment({id:d.id,chapter,variant}));dispatch(resetDemoCoastalPlayerIntegrationChecks(d.id));close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...pose});}}>{p.title}</button>)}<button onClick={()=>{dispatch(resetDemoCoastalPlayerIntegration(d.id));dispatch(resetDemoCoastalPlayerIntegrationChecks(d.id));close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:Object.keys(d.ids)[0]});}}>Reset {d.trial.label}</button></fieldset>)}
      <label>Boatyard moment <select aria-label="Boatyard moment" value={coastalBoatyardMoment} onChange={e=>setCoastalBoatyardMoment(e.target.value)}>{Object.entries(COASTAL_BOATYARD_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <label>Boatyard measured patch <select aria-label="Boatyard measured patch" value={coastalBoatyardVariant} onChange={e=>setCoastalBoatyardVariant(e.target.value)}><option value="two-piece">Two-piece measured patch</option><option value="three-piece">Three-piece measured patch</option></select></label>
      <button onClick={()=>{const p=coastalBoatyardDemoPose(coastalBoatyardMoment,coastalBoatyardVariant);if(!p)return;dispatch(setDemoCoastalBoatyardMoment({id:coastalBoatyardMoment,variant:coastalBoatyardVariant}));dispatch(resetDemoCoastalBoatyardChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...p});}}>Enter boatyard moment</button>
      <button onClick={()=>{dispatch(resetDemoCoastalBoatyard());dispatch(resetDemoCoastalBoatyardChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'coastalBoatyardGate'});}}>Reset boatyard</button>
      <label>Arrival Quay moment <select aria-label="Arrival Quay moment" value={coastalArrivalMoment} onChange={e=>setCoastalArrivalMoment(e.target.value)}>{Object.entries(COASTAL_ARRIVAL_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <label>Arrival Quay account <select aria-label="Arrival Quay account" value={coastalArrivalVariant} onChange={e=>setCoastalArrivalVariant(e.target.value)}><option value="warehouse-first">Storehouse first, then travellers’ court</option><option value="court-first">Travellers’ court first, then storehouse</option></select></label>
      <button onClick={()=>{const p=coastalArrivalDemoPose(coastalArrivalMoment,coastalArrivalVariant);dispatch(setDemoCoastalArrivalMoment({id:coastalArrivalMoment,variant:coastalArrivalVariant}));dispatch(resetDemoCoastalArrivalChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...p});}}>Enter Arrival Quay moment</button>
      <button onClick={()=>{dispatch(resetDemoCoastalArrival());dispatch(resetDemoCoastalArrivalChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'harbourarrival'});}}>Reset Arrival Quay</button>
      <label>Pass Departure moment <select aria-label="Pass Departure moment" value={passMoment} onChange={e=>setPassMoment(e.target.value)}>{Object.entries(MOUNTAIN_PASS_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <label>Retelling detail <select aria-label="Retelling detail" value={passVariant} onChange={e=>setPassVariant(e.target.value)}><option value="wrong-time">The time changes</option><option value="wrong-need">The quiet visitor changes</option></select></label>
      <label>Departure stop order <select aria-label="Departure stop order" value={passRoute} onChange={e=>setPassRoute(e.target.value)}><option value="shelter-first">Shelter, station, then pass</option><option value="station-first">Station, shelter, then pass</option></select></label>
      <label>Departure weather account <select aria-label="Departure weather account" value={passWeather} onChange={e=>setPassWeather(e.target.value)}><option value="east-wet">Wetness east, frost west</option><option value="west-wet">Wetness west, frost east</option></select></label>
      <label>Departure visitor requests <select aria-label="Departure visitor requests" value={passNeeds} onChange={e=>setPassNeeds(e.target.value)}><option value="sami-quiet">Sami asks for quiet, Rana for dry storage</option><option value="rana-quiet">Rana asks for quiet, Sami for dry storage</option></select></label>
      <button onClick={()=>{const p=mountainPassDemoPose(passMoment,passVariant,passRoute,passWeather,passNeeds);dispatch(setDemoMountainPassMoment({id:passMoment,variant:passVariant,route:passRoute,weatherVariant:passWeather,shelterVariant:passNeeds}));dispatch(resetDemoMountainPassChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...p});}}>Enter Pass Departure moment</button>
      <button onClick={()=>{dispatch(resetDemoMountainPass());dispatch(resetDemoMountainPassChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'passcourt'});}}>Reset Pass Departure</button>
      <label>Shelter moment <select aria-label="Shelter moment" value={shelterMoment} onChange={e=>setShelterMoment(e.target.value)}>{Object.entries(MOUNTAIN_SHELTER_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <label>Visitor requests <select aria-label="Visitor requests" value={shelterVariant} onChange={e=>setShelterVariant(e.target.value)}><option value="sami-quiet">Sami asks for quiet, Rana for dry storage</option><option value="rana-quiet">Rana asks for quiet, Sami for dry storage</option></select></label>
      <label>Shelter work order <select aria-label="Shelter work order" value={shelterOrder} onChange={e=>setShelterOrder(e.target.value)}><option value="cloth-first">Clothmaker first</option><option value="carpentry-first">Carpenter first</option></select></label>
      <button onClick={()=>{const p=mountainShelterDemoPose(shelterMoment,shelterVariant,shelterOrder);dispatch(setDemoMountainShelterMoment({id:shelterMoment,variant:shelterVariant,order:shelterOrder}));dispatch(resetDemoMountainShelterChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...p});}}>Enter Shelter moment</button>
      <button onClick={()=>{dispatch(resetDemoMountainShelter());dispatch(resetDemoMountainShelterChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'sheltercourt'});}}>Reset Shelter</button>
      <label>Weather moment <select aria-label="Weather moment" value={weatherMoment} onChange={e=>setWeatherMoment(e.target.value)}>{Object.entries(MOUNTAIN_WEATHER_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <label>Observation side <select aria-label="Observation side" value={weatherVariant} onChange={e=>setWeatherVariant(e.target.value)}><option value="east-wet">Wetness east, frost west</option><option value="west-wet">Wetness west, frost east</option></select></label>
      <label>Weather work order <select aria-label="Weather work order" value={weatherOrder} onChange={e=>setWeatherOrder(e.target.value)}><option value="messenger-first">Messenger first</option><option value="observer-first">Observer first</option></select></label>
      <button onClick={()=>{const p=mountainWeatherDemoPose(weatherMoment,weatherVariant,weatherOrder);dispatch(setDemoMountainWeatherMoment({id:weatherMoment,variant:weatherVariant,order:weatherOrder}));dispatch(resetDemoMountainWeatherChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...p});}}>Enter Weather moment</button>
      <button onClick={()=>{dispatch(resetDemoMountainWeather());dispatch(resetDemoMountainWeatherChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'weatherridge'});}}>Reset Weather</button>
      <label>Hearth moment <select aria-label="Hearth moment" value={hearthMoment} onChange={e=>setHearthMoment(e.target.value)}>{Object.entries(MOUNTAIN_HEARTH_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <label>First household meal <select aria-label="First household meal" value={hearthVariant} onChange={e=>setHearthVariant(e.target.value)}><option value="breakfast">Breakfast before work</option><option value="lunch">Lunch before work</option></select></label>
      <label>Hearth work order <select aria-label="Hearth work order" value={hearthOrder} onChange={e=>setHearthOrder(e.target.value)}><option value="cook-first">Cook first</option><option value="baker-first">Baker first</option></select></label>
      <button onClick={()=>{const p=mountainHearthDemoPose(hearthMoment,hearthVariant,hearthOrder);dispatch(setDemoMountainHearthMoment({id:hearthMoment,variant:hearthVariant,order:hearthOrder}));dispatch(resetDemoMountainHearthChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...p});}}>Enter Hearth moment</button>
      <button onClick={()=>{dispatch(resetDemoMountainHearth());dispatch(resetDemoMountainHearthChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'hearthlane'});}}>Reset Hearth</button>
      <label>Court moment <select aria-label="Court moment" value={healerMoment} onChange={e=>setHealerMoment(e.target.value)}>{Object.entries(MOUNTAIN_HEALER_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <label>Revised waiting place <select aria-label="Revised waiting place" value={healerVariant} onChange={e=>setHealerVariant(e.target.value)}><option value="inside">The quiet room</option><option value="shade">The court shade</option></select></label>
      <label>Court help order <select aria-label="Court help order" value={healerOrder} onChange={e=>setHealerOrder(e.target.value)}><option value="chair-first">Waiting place first</option><option value="message-first">Family message first</option></select></label>
      <button onClick={()=>{const p=mountainHealerDemoPose(healerMoment,healerVariant,healerOrder);dispatch(setDemoMountainHealerMoment({id:healerMoment,variant:healerVariant,order:healerOrder}));dispatch(resetDemoMountainHealerChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...p});}}>Enter Court moment</button>
      <button onClick={()=>{dispatch(resetDemoMountainHealer());dispatch(resetDemoMountainHealerChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'healercourt'});}}>Reset Court</button>
      <label>Arrival moment <select aria-label="Arrival moment" value={arrivalMoment} onChange={e=>setArrivalMoment(e.target.value)}>{Object.entries(MOUNTAIN_ARRIVAL_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <label>Arrival weather <select aria-label="Arrival weather" value={arrivalSituation} onChange={e=>setArrivalSituation(e.target.value)}><option value="heat">Heat and wind</option><option value="cold">Cold and fog</option></select></label>
      <button onClick={()=>{const p=mountainArrivalDemoPose(arrivalMoment,arrivalSituation);dispatch(setDemoMountainArrivalMoment({id:arrivalMoment,situation:arrivalSituation}));dispatch(resetDemoMountainArrivalChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...p});}}>Enter Arrival moment</button>
      <button onClick={()=>{dispatch(resetDemoMountainArrival());dispatch(resetDemoMountainArrivalChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'ridgeentry'});}}>Reset Arrival</button>
      <label>Departure moment <select aria-label="Departure moment" value={departureMoment} onChange={e=>setDepartureMoment(e.target.value)}>{Object.entries(BEDOUIN_DEPARTURE_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <label>Departure bundle <select aria-label="Departure bundle" value={departureOrder} onChange={e=>setDepartureOrder(e.target.value)}><option value="blue">You carry blue, Murad carries green</option><option value="green">You carry green, Murad carries blue</option></select></label>
      <label>Remembered Stars landmark <select aria-label="Remembered Stars landmark" value={departureLandmark} onChange={e=>setDepartureLandmark(e.target.value)}><option value="hill">Hill</option><option value="valley">Valley</option></select></label>
      <button onClick={()=>{const p=BEDOUIN_DEPARTURE_DEMO_MOMENTS[departureMoment];dispatch(setDemoBedouinDepartureMoment({id:departureMoment,order:departureOrder,lastLandmark:departureLandmark,minute:store.getState().time.totalGameMinutes}));dispatch(resetDemoBedouinDepartureChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:p.map,position:p.position});}}>Enter Departure moment</button>
      <button onClick={()=>{dispatch(resetDemoBedouinDeparture());dispatch(resetDemoBedouinDepartureChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'departurecircle'});}}>Reset Departure</button>
      <label>Stars moment <select aria-label="Stars moment" value={starsMoment} onChange={e=>setStarsMoment(e.target.value)}>{Object.entries(BEDOUIN_STARS_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <label>Ridge order <select aria-label="Ridge order" value={starsRoute} onChange={e=>setStarsRoute(e.target.value)}><option value="outward">Hill, slope, valley</option><option value="return">Valley, slope, hill</option></select></label>
      <button onClick={()=>{const p=BEDOUIN_STARS_DEMO_MOMENTS[starsMoment];dispatch(setDemoBedouinStarsMoment({id:starsMoment,route:starsRoute,minute:store.getState().time.totalGameMinutes}));dispatch(resetDemoBedouinStarsChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:p.map,position:p.position});}}>Enter Stars moment</button>
      <button onClick={()=>{dispatch(resetDemoBedouinStars());dispatch(resetDemoBedouinStarsChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'watchground'});}}>Reset Stars</button>
      <label>Stories moment <select aria-label="Stories moment" value={storiesMoment} onChange={e=>setStoriesMoment(e.target.value)}>{Object.entries(BEDOUIN_STORIES_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <p>Stories recalls the completed Weavers cloth. If no cloth is finished, this chapter uses the selected cloth request below.</p>
      <button onClick={()=>{const p=BEDOUIN_STORIES_DEMO_MOMENTS[storiesMoment];dispatch(setDemoBedouinStoriesMoment({id:storiesMoment,variant:weaversOrder,minute:store.getState().time.totalGameMinutes}));dispatch(resetDemoBedouinStoriesChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:p.map,position:p.position});}}>Enter Stories moment</button>
      <button onClick={()=>{dispatch(resetDemoBedouinStories());dispatch(resetDemoBedouinStoriesChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'storycircle'});}}>Reset Stories</button>
      <label>Weavers moment <select aria-label="Weavers moment" value={weaversMoment} onChange={e=>setWeaversMoment(e.target.value)}>{Object.entries(BEDOUIN_WEAVERS_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <label>Cloth request <select aria-label="Cloth request" value={weaversOrder} onChange={e=>setWeaversOrder(e.target.value)}><option value="stripes">Blue wool with lines</option><option value="checks">Red cotton with squares</option></select></label>
      <button onClick={()=>{const p=BEDOUIN_WEAVERS_DEMO_MOMENTS[weaversMoment];dispatch(setDemoBedouinWeaversMoment({id:weaversMoment,variant:weaversOrder,minute:store.getState().time.totalGameMinutes}));dispatch(resetDemoBedouinWeaversChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:p.map,position:p.position});}}>Enter Weavers moment</button>
      <button onClick={()=>{dispatch(resetDemoBedouinWeavers());dispatch(resetDemoBedouinWeaversChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'weaverscourt'});}}>Reset Weavers</button>
      <label>Herds moment <select aria-label="Herds moment" value={herdsMoment} onChange={e=>setHerdsMoment(e.target.value)}>{Object.entries(BEDOUIN_HERDS_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <label>Chosen herd group <select aria-label="Chosen herd group" value={herdsGroup} onChange={e=>setHerdsGroup(e.target.value)}><option value="tree">Triangle mark, near the tree</option><option value="rock">Square mark, behind the rock</option></select></label>
      <button onClick={()=>{const p=BEDOUIN_HERDS_DEMO_MOMENTS[herdsMoment];dispatch(setDemoBedouinHerdsMoment({id:herdsMoment,variant:herdsGroup,minute:store.getState().time.totalGameMinutes}));dispatch(resetDemoBedouinHerdsChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:p.map,position:p.position});}}>Enter Herds moment</button>
      <label>Camp welcome moment <select aria-label="Camp welcome moment" value={campMoment} onChange={e=>setCampMoment(e.target.value)}>{Object.entries(BEDOUIN_WELCOME_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <label>Invited reader <select aria-label="Invited reader" value={campGuest} onChange={e=>setCampGuest(e.target.value)}><option value="rania">Rania, long green scarf</option><option value="munira">Munira, short green scarf</option></select></label>
      <button onClick={()=>{const p=BEDOUIN_WELCOME_DEMO_MOMENTS[campMoment];dispatch(setDemoBedouinWelcomeMoment({id:campMoment,variant:campGuest,minute:store.getState().time.totalGameMinutes}));dispatch(resetDemoBedouinWelcomeChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:p.map,position:p.position});}}>Enter Camp moment</button>
      <label>Learning support <select aria-label="Learning support" value={profile} onChange={(event) => dispatch(setDemoProfile(event.target.value))}><option value="beginner">Beginner</option><option value="letters">I know the letters</option><option value="reader">I can read Arabic</option></select></label>
      <button onClick={() => { dispatch(resetDemoOpening()); close(); setTools(false); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', map: 'bedroom' }); }}>Reset this opening</button>
      <button onClick={() => { dispatch(resetDemoVillageVisits()); dispatch(resetDemoVillageChecks()); close(); setTools(false); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', map: 'pondedge' }); }}>Reset these village visits</button>
      <button onClick={()=>{dispatch(resetDemoArchives());dispatch(resetDemoArchivesChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'archivegate'});}}>Reset these Archives</button>
      <button onClick={()=>{dispatch(resetDemoBedouinScholar());dispatch(resetDemoBedouinScholarChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'counciltent'});}}>Reset the Camp scholar and page</button>
      <button onClick={()=>{dispatch(resetDemoFarmlandScholar());dispatch(resetDemoFarmlandScholarChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'seedlibrary'});}}>Reset the Farmland scholar and page</button>
      <button onClick={()=>{dispatch(resetDemoBedouinHerds());dispatch(resetDemoBedouinHerdsChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'herdgate'});}}>Reset Herds</button>
      <button onClick={()=>{dispatch(resetDemoBedouinWelcome());dispatch(resetDemoBedouinWelcomeChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'welcomecircle'});}}>Reset Camp welcome</button>
      <button onClick={()=>{dispatch(resetDemoHarvest());dispatch(resetDemoHarvestChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'harvestgreen'});}}>Reset Harvest</button>
      <button onClick={()=>{dispatch(resetDemoFarmWorkshops());dispatch(resetDemoFarmWorkshopsChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'workshopcourt'});}}>Reset Farm Workshops</button>
      <button onClick={()=>{dispatch(resetDemoAnimalCare());dispatch(resetDemoAnimalCareChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'keepersyard'});}}>Reset Animal care</button>
      <button onClick={()=>{dispatch(resetDemoOrchard());dispatch(resetDemoOrchardChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'sortingyard'});}}>Reset Orchard</button>
      <button onClick={()=>{dispatch(resetDemoCanal());dispatch(resetDemoCanalChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'canaljunction'});}}>Reset Canal Junction</button>
      <button onClick={()=>{dispatch(resetDemoFarmVillage());dispatch(resetDemoFarmVillageChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'farmsquare'});}}>Reset Farm Village</button>
      <button onClick={()=>{dispatch(resetDemoCouncil());dispatch(resetDemoCouncilChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'councilcourt'});}}>Reset Trade Council</button>
      <button onClick={()=>{dispatch(resetDemoEvening());dispatch(resetDemoEveningChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'eveningsquare'});}}>Reset the Evening Market</button>
      <button onClick={()=>{dispatch(resetDemoExchange());dispatch(resetDemoExchangeChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'exchangeplaza'});}}>Reset the Exchange</button>
      <button onClick={()=>{dispatch(resetDemoMakers());dispatch(resetDemoMakersChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'makerscourt'});}}>Reset Craft Streets</button>
      <button onClick={()=>{dispatch(resetDemoProvisions());dispatch(resetDemoProvisionsChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'provisionsquare'});}}>Reset the Provision Lanes</button>
      <button onClick={()=>{dispatch(resetDemoMarketArrival());dispatch(resetDemoMarketArrivalChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'marketarrival'});}}>Reset the Caravan Market</button>
      <button onClick={()=>{dispatch(resetDemoMarketScholar());dispatch(resetDemoMarketScholarChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'contractroom'});}}>Reset the Marketplace scholar and page</button>
      <button onClick={()=>{dispatch(resetDemoLibraryScholar());dispatch(resetDemoLibraryScholarChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'archivestudy'});}}>Reset the Library scholar and page</button>
      <button onClick={()=>{dispatch(resetDemoObservatory());dispatch(resetDemoObservatoryChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'observatorycourt'});}}>Reset this Observatory</button>
      <button onClick={()=>{dispatch(resetDemoScriptSchool());dispatch(resetDemoScriptChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'scriptcourt'});}}>Reset this Script School</button>
      <button onClick={()=>{dispatch(resetDemoCatalogue());dispatch(resetDemoCatalogueChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'cataloguehall'});}}>Reset this Catalogue</button>
      <button onClick={()=>{dispatch(resetDemoBinders());dispatch(resetDemoBindersChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:"travel",map:"binderyard"});}}>Reset this Binders’ Lane</button>
      <button onClick={()=>{dispatch(resetDemoLibraryEntrance());dispatch(resetDemoLibraryEntranceChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'librarycourt'});}}>Reset this Library entrance</button>
      <button onClick={()=>{dispatch(resetDemoFirstScholar());dispatch(resetDemoFirstScholarChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:"travel",map:"libraryborder"});}}>Reset the first scholar and page</button>
      <button onClick={()=>{dispatch(resetDemoDeparture());dispatch(resetDemoDepartureChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'dunewest'});}}>Reset these departure notes</button>
      <button onClick={() => {dispatch(resetDemoCaravan());dispatch(resetDemoCaravanChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'dunewest'});}}>Reset this Caravan Road</button>
      <button onClick={() => { dispatch(resetDemoScholars()); dispatch(resetDemoScholarsChecks()); close(); setTools(false); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', map: 'scholarscourtyard' }); }}>Reset this Scholars’ Quarter</button>
      <button onClick={() => { dispatch(resetDemoSouk()); dispatch(resetDemoSoukChecks()); close(); setTools(false); EventBus.emit(EVENTS.OPENING_COMMAND, { command:'travel',map:'souksquare' }); }}>Reset this Souk</button>
      <button onClick={() => { dispatch(resetDemoSpring()); dispatch(resetDemoSpringChecks()); close(); setTools(false); EventBus.emit(EVENTS.OPENING_COMMAND, { command: "travel", map: "springpool" }); }}>Reset this Spring</button>
      <button onClick={() => { dispatch(resetDemoGroves()); dispatch(resetDemoGrovesChecks()); close(); setTools(false); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', map: 'datefarm' }); }}>Reset these Groves</button>
      <button onClick={() => { dispatch(resetDemoRoad()); dispatch(resetDemoRoadChecks()); setRunning(false); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'walk' }); close(); setTools(false); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', map: 'northroad' }); }}>Reset this road</button>
      {life.town && <><button onClick={() => dispatch(setPaused(!paused))}>{paused ? 'Resume time' : 'Freeze time'}</button>
        <button onClick={() => dispatch(advanceTime(60))}>Advance one hour</button>
        <button onClick={() => dispatch(supplyDemoOasisWork())}>Stock the demo workyard</button>
        <button onClick={() => { dispatch(resetDemoOasisWork(store.getState().time.totalGameMinutes)); dispatch(resetDemoOasisChecks()); setTools(false); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', map: 'backlanes' }); }}>Reset this workyard</button></>}
      <button onClick={() => setCourtyardImport(!courtyardImport)}>Courtyard: compare, copy or keep</button>


      <button onClick={returnToWorld}>Back to the world</button><button onClick={() => setTools(false)}>Close</button>
    </section>}
    {courtyardImport && <section className={styles.tools} style={{display:tools?undefined:'none'}} role="dialog" aria-modal="true" aria-label="Courtyard">
      <button onClick={()=>setCourtyardImport(false)}>Back to the word book</button>
      <CourtyardCampaignPlayer mode={IS_DEMO?'demo':'normal'} getScene={getCourtyardScene} onBeforeRoute={beforeCourtyardRoute}/>
    </section>}
    {moment && !tools && <section className={styles.moment} role="dialog" aria-label="Opening moment" key={`${moment.id}:${moment.breadReady || false}`}>
      <button className={styles.close} onClick={close}>Close</button>{body}<p className={styles.note}>{IS_DEMO ? 'Explore freely. These visits stay separate from your normal journey.' : 'Tap Hear to listen, or use pronunciation support.'}</p>
    </section>}
  </main>;
}

function SpringJournal({ spring }) {
  if (!spring || spring.supply === 'idle' && !spring.discoveries.length && !spring.echoVisited && (!spring.route || spring.route.phase === 'idle')) return null;
  return <><h3>The Spring</h3>{spring.route && spring.route.phase !== 'idle' && <p>Water route: {spring.route.phase === 'returned' ? 'Blue, behind the waterfall. Khadija remembers your report.' : spring.route.phase === 'opened' ? 'The reed-bank bed has water. Report to Khadija.' : spring.route.phase === 'searching' ? `${spring.route.surveyed.length} of 3 outlets compared.` : `Khadija’s conversation: ${spring.route.talkIndex} of 4 turns.`}</p>}<p>Water jar: {spring.supply === 'delivered' ? 'On Khadija’s table.' : spring.supply === 'carrying' ? 'Carry it to Khadija’s table.' : 'Look on the reed-bank drying shelf.'}</p><p>{spring.discoveries.includes('ledge') && 'Waterfall ledge found. '}{spring.discoveries.includes('cave') && 'Outer cave found. '}{spring.echoVisited && 'Echo pool visited. Speaking stays optional.'}</p></>;
}

function SoukJournal({souk}) {
  if(!souk)return null;
  const meal=souk.introduced||souk.phase!=='idle',market=souk.market&&souk.market.stage!=='idle';
  if(!meal&&!market)return null;
  return <>{meal&&<><h3>The traders’ shared meal</h3><p>{souk.complete?'Bread, honey and cloth are on the caravanserai table. Hassan remembers it.':`Honey: ${souk.honeyPlaced?'on the table':souk.phase==='carrying'?'bought':`${souk.talkIndex} of 6 shopping turns`}. Cloth: ${souk.clothPlaced?'on the table':`${souk.weave} of 3 woven strips`}. Bread: ${souk.bake}.`}</p><p>{souk.coins} of 10 order coins remain.</p></>}{market&&<><h3>Yasir’s price cards</h3><p>{souk.market.stage==='reported'?'Hassan remembers the clear cards. Yasir offers another set of quotes on a return visit.':souk.market.stage==='ready'?'All three cards are in place. Tell Hassan beside the fountain.':`${souk.market.confirmed.length} of 3 cards checked. Return to Yasir’s spice-shop counter.`}</p></>}</>;
}

function ScholarsJournal({scholars}) {
  if(!scholars||!scholars.introduced&&!scholars.quranPages.length&&(!scholars.townRecords||scholars.townRecords.phase==='idle'))return null;
  return <><h3>The library catalogue</h3><p>{scholars.stage==='reported'?'Ibrahim remembers the repaired book, pen and gold labels.':scholars.stage==='ready'?'Three labels are ready. Tell Ibrahim in his library.':`${scholars.labels.length} of 3 labels repaired at the library desks.`}</p><p>{scholars.quranPages.length} of 3 familiar Quran word pages visited.</p>{scholars.townRecords&&scholars.townRecords.phase!=='idle'&&<><h3>The town records</h3><p>{scholars.townRecords.phase==='reported'?'Ibrahim remembers water at the well, bread at the market and pens at the school.':`${scholars.townRecords.confirmed.length} of 3 place records written. ${scholars.townRecords.observed.length} places observed.`}</p></>}</>;
}

function CaravanJournal({route}){
  if(!route||route.phase==='idle'&&(!route.departure||route.departure.phase==='idle'))return null;
  const d=route.departure;
  return <>{route.phase!=='idle'&&<><h3>Rashid’s route check</h3><p>{route.phase==='reported'?'Rashid remembers the three checked landmarks on the route board.':`${route.checked.length} of 3 markers checked. Visit the camp, eastern dunes and fort cellar, then return to Rashid.`}</p></>}{d&&d.phase!=='idle'&&<><h3>The departure notes</h3><p>{d.reports.length} of 3 travel reports remembered. {d.phase==='talking'?'Finish the exchange with Rashid.':d.phase==='visiting'?'Visit the agreed stop.':d.phase==='arrived'?'Report back to Rashid.':d.reports.length<3?'Rashid has another travel note.':'The water, rope and shelter plans are recorded.'}</p></>}</>;
}
