import {storyConnectionProjectMap} from '../../data/oasis/campaignCompleteStoryConnectionPlaces.js';
import {storyConnectionPhysical,storyConnectionReserveWorkers} from '../../services/campaignCompleteStoryConnectionRuntime.js';
import {CampaignCompleteStoryConnectionParty} from '../systems/CampaignCompleteStoryConnectionParty.js';
import {createCampaignCompleteControllerAccess,campaignCompletePresentationDisplay} from '../systems/CampaignCompleteControllerAccess.js';
import {bedouinWeaversCarry} from '../../data/oasis/bedouinWeaversProjection.js';
import {bedouinHerdsCarry} from '../../data/oasis/bedouinHerdsProjection.js';
import {createCampaignStreamingCompletePreview,campaignStreamingUsePeoplePages} from '../../services/campaignStreamingCompletePreview.js';
import {professionDepthCompletePreviewRigAssets as campaignStreamingProfessionRigAssets} from '../../data/oasis/professionDepthCompletePreviewRuntime.js';
import {professionDepthCompletePreviewMap,professionDepthCompletePreviewPlayer,professionDepthCompletePreviewPreload,professionDepthCompletePreviewBind,professionDepthCompletePreviewDraw,professionDepthCompletePreviewDestroy,professionDepthCompletePreviewGuide,professionDepthCompletePreviewWarpAllowed} from '../../data/oasis/professionDepthCompletePreviewRuntime.js';
import {focusJourneysCompleteEnsureMedia,focusJourneysCompleteBind} from '../../data/oasis/focusJourneysCompletePreviewRuntime.js';
import {postStoryDestinationAllowed,postStoryPhysical,postStoryPreload,postStoryEnsureMedia,postStoryBindScene,postStoryDrawCarry} from '../../data/oasis/postStoryCompletePreviewRuntime.js';
import {postStoryDestination,POST_STORY_ASSETS} from '../../data/oasis/postStoryCompletePreviewPlaces.js';
import{palaceEndingRegistrationContinueRoute}from'../../data/oasis/PalaceEndingRegistrationBridge.js';import{coastalPlayerIntegrationPhysicalCurrent}from'../../data/oasis/coastalPlayerIntegrationActions.js';
import {nativePeopleAtlasInfo} from '../../data/oasis/nativePeopleAtlas.js';
const COASTAL_PLAYER_INTEGRATION_ART=Object.fromEntries(Object.entries(COASTAL_PLAYER_INTEGRATION_ART_ALL).filter(([id])=>["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar","palaceEnding"].some(p=>id.startsWith(p))));
const COASTAL_PLAYER_INTEGRATION_IDS=Object.fromEntries(Object.entries(COASTAL_PLAYER_INTEGRATION_IDS_ALL).filter(([id])=>["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar","palaceEnding"].some(p=>id.startsWith(p))));
import {COASTAL_PLAYER_INTEGRATION_IDS as COASTAL_PLAYER_INTEGRATION_IDS_ALL,COASTAL_PLAYER_INTEGRATION_ART as COASTAL_PLAYER_INTEGRATION_ART_ALL} from '../../data/oasis/coastalPlayerIntegrationRegistry.js';
import {coastalPlayerIntegrationGate,coastalPlayerIntegrationDrawCarry,coastalPlayerIntegrationDestinationAllowed,coastalPlayerIntegrationPhysical} from '../../data/oasis/coastalPlayerIntegrationScene.js';
import {COASTAL_BOATYARD_IDS} from '../../data/oasis/coastalBoatyardPlaces.js';
import {COASTAL_BOATYARD_ART} from '../../data/oasis/coastalBoatyardArt.js';
import {coastalBoatyardAvailable} from '../../data/oasis/coastalBoatyardCommands.js';
import {coastalBoatyardDrawCarry} from '../../data/oasis/coastalBoatyardSceneBridge.js';
import {COASTAL_ARRIVAL_IDS,COASTAL_ARRIVAL_ART_CONTRACT} from '../../data/oasis/coastalArrivalPlaces.js';
import {coastalArrivalPlayerCarry} from '../../data/oasis/coastalArrivalProjection.js';
import {MOUNTAIN_SCHOLAR_IDS,MOUNTAIN_SCHOLAR_ART} from '../../data/oasis/mountainScholarPlaces.js';
import {mountainPassCommand} from '../../store/slices/oasisJourneySlice.js';
import {MountainPassGuide} from '../systems/MountainPassGuide.js';
import {MOUNTAIN_PASS_IDS,MOUNTAIN_PASS_GUIDE,PASS_HELD_GRIPS} from '../../data/oasis/mountainPassPlaces.js';
import {mountainShelterCommand} from '../../store/slices/oasisJourneySlice.js';
import {MountainShelterWorkers} from '../systems/MountainShelterWorkers.js';
import {MOUNTAIN_SHELTER_IDS,SHELTER_HELD_GRIPS} from '../../data/oasis/mountainShelterPlaces.js';
import {MOUNTAIN_SHELTER_ACTORS} from '../../data/oasis/mountainShelterWork.js';
import {mountainWeatherCommand} from '../../store/slices/oasisJourneySlice.js';
import {MountainWeatherWorkers} from '../systems/MountainWeatherWorkers.js';
import {MOUNTAIN_WEATHER_IDS} from '../../data/oasis/mountainWeatherPlaces.js';
import {MOUNTAIN_WEATHER_ACTORS} from '../../data/oasis/mountainWeatherWork.js';
import {WEATHER_WORK_GRIPS} from '../../data/oasis/mountainWeatherProjection.js';
import {mountainHearthCommand} from '../../store/slices/oasisJourneySlice.js';
import {MountainHearthWorkers} from '../systems/MountainHearthWorkers.js';
import {MOUNTAIN_HEARTH_IDS} from '../../data/oasis/mountainHearthPlaces.js';
import {MOUNTAIN_HEARTH_ACTORS} from '../../data/oasis/mountainHearthWork.js';
import {HEARTH_WORK_GRIPS} from '../../data/oasis/mountainHearthProjection.js';
import {mountainHealerCommand} from '../../store/slices/oasisJourneySlice.js';
import {MountainHealerWorkers} from '../systems/MountainHealerWorkers.js';
import {MOUNTAIN_HEALER_IDS,MOUNTAIN_HEALER_ACTORS} from '../../data/oasis/mountainHealerPlaces.js';
import {HEALER_TOWEL_GRIPS} from '../../data/oasis/mountainHealerProjection.js';
import {mountainArrivalCommand} from '../../store/slices/oasisJourneySlice.js';
import {safeOpeningArrival} from '../../data/opening/safeArrival.js';
import {MountainArrivalTraveller} from '../systems/MountainArrivalTraveller.js';
import {MOUNTAIN_ARRIVAL_IDS} from '../../data/oasis/mountainArrivalPlaces.js';
import {bedouinDepartureCommand} from '../../store/slices/oasisJourneySlice.js';
import {BedouinDepartureCompanion} from '../systems/BedouinDepartureCompanion.js';
import {BEDOUIN_DEPARTURE_IDS} from '../../data/oasis/bedouinDeparturePlaces.js';
import {departureCarry} from '../../data/oasis/bedouinDepartureProjection.js';
import {bedouinStarsCommand} from '../../store/slices/oasisJourneySlice.js';
import {BedouinStarsGuide} from '../systems/BedouinStarsGuide.js';
import {BEDOUIN_STARS_IDS} from '../../data/oasis/bedouinStarsPlaces.js';
import {bedouinStoriesCommand} from '../../store/slices/oasisJourneySlice.js';
import {BedouinStoriesWorkers} from '../systems/BedouinStoriesWorkers.js';
import {BEDOUIN_STORIES_IDS} from '../../data/oasis/bedouinStoriesPlaces.js';
import {bedouinWeaversCommand} from '../../store/slices/oasisJourneySlice.js';
import {BedouinWeaversWorkers} from '../systems/BedouinWeaversWorkers.js';
import {BEDOUIN_WEAVERS_IDS} from '../../data/oasis/bedouinWeaversPlaces.js';
import {bedouinHerdsCommand} from '../../store/slices/oasisJourneySlice.js';
import {BedouinHerdsWorkers} from '../systems/BedouinHerdsWorkers.js';
import {BEDOUIN_HERDS_IDS} from '../../data/oasis/bedouinHerdsPlaces.js';
import {bedouinWelcomeCommand,harvestCommand} from '../../store/slices/oasisJourneySlice.js';
import {BedouinWelcomeWorkers} from '../systems/BedouinWelcomeWorkers.js';
import {BEDOUIN_WELCOME_IDS} from '../../data/oasis/bedouinWelcomePlaces.js';
import {HarvestWorkers} from '../systems/HarvestWorkers.js';
import {HARVEST_IDS} from '../../data/oasis/harvestPlaces.js';
import {farmWorkshopsCommand} from '../../store/slices/oasisJourneySlice.js';
import {FarmWorkshopsWorkers} from '../systems/FarmWorkshopsWorkers.js';
import {FARM_WORKSHOPS_IDS} from '../../data/oasis/farmWorkshopsPlaces.js';
import {farmWorkshopsCargo} from '../../data/oasis/farmWorkshops.js';
import {animalCareCommand} from '../../store/slices/oasisJourneySlice.js';
import {AnimalCareWorkers} from '../systems/AnimalCareWorkers.js';
import {ANIMAL_CARE_IDS} from '../../data/oasis/animalCarePlaces.js';
import {makerCommand} from '../../store/slices/oasisJourneySlice.js';
import {makerWorkDue} from '../../data/oasis/makers.js';
import { SCHOLARS_MAP_IDS } from '../../data/oasis/scholarsPlaces.js';
import { SOUK_MAP_IDS } from '../../data/oasis/soukPlaces.js';
import Phaser from 'phaser';
import { OPENING_PLACEMENTS, getOpeningMap, openingBlocked } from '../../data/opening/placements.js';
import { NativeGridWalker, GRID_DIRECTIONS } from '../systems/NativeGridWalker.js';
import { createOpeningLifeStamp } from '../systems/OpeningLifeStamp.js';
import { createOpeningPlaceTransition } from '../systems/OpeningPlaceTransition.js';
import { store } from '../../store/store.js';
import { DEMO_OPENING_DEFAULT, setDemoOpeningPosition } from '../../store/slices/demoSlice.js';
import { EventBus } from '../../utils/eventBus.js';
import { EVENTS } from '../../utils/eventBusTypes.js';
import { NATIVE_LETTERS as LETTERS, nativeLetterFor as letterFor } from '../../data/oasis/roadCurriculum.js';
import { roadTransition } from '../../data/oasis/roadPlaces.js';
import { landRoadStep } from '../../store/slices/oasisJourneySlice.js';
import { IS_DEMO } from '../../services/playMode.js';
import { setOpeningPosition } from '../../store/slices/openingSlice.js';
import { freshOpeningLearning, nextOpeningLetter, openingDueWords } from '../../data/opening/learning.js';
import { TimeSystem } from '../systems/TimeSystem.js';
import {openingCameraFocus} from '../../data/opening/camera.js';
import { NativeWorkers } from '../systems/NativeWorkers.js';
import { startOasisLife, saveOasisWorker } from '../../store/slices/oasisLifeSlice.js';
import { oasisWorkerGoals, householdBreadServed } from '../../data/oasis/life.js';
import { observePond } from '../../store/slices/villageLifeSlice.js';
import { POND_WORDS } from '../../data/oasis/villageLife.js';

const directionRows = { down: 0, left: 1, right: 2, up: 3 };
const assetRoot = `${import.meta.env.BASE_URL}assets/opening/`;
const peopleAtlas=nativePeopleAtlasInfo(OPENING_PLACEMENTS.peopleRows);
if(!peopleAtlas)throw Error('The registered native cast must preserve every original atlas row.');
export class OpeningScene extends Phaser.Scene {
  constructor() { super('OpeningScene'); }
  preload() { this.loadFailed=false; }
  create() {
    if (this.loadFailed) return;
    this.worldStreamingDisposed=false;
    this.worldEntryPending=false;this.worldEntryRevision=0;
    this.motionQuery=window.matchMedia('(prefers-reduced-motion: reduce)');
    this.lifeStampFor=createOpeningLifeStamp();
    this.placeTransition=createOpeningPlaceTransition(this,()=>Boolean(store.getState().settings.reducedMotion||this.motionQuery.matches),OPENING_PLACEMENTS.palette.void);
    this.worldStreaming=createCampaignStreamingCompletePreview(this,{
      beforeDraw:(_scene,id,options)=>this.placeTransition.beforeDraw(id,options),
      canEnter:id=>Boolean(OPENING_PLACEMENTS.maps[id])&&!(!professionDepthCompletePreviewWarpAllowed(this,id,store.getState(),{demo:IS_DEMO}))&&!(!postStoryDestinationAllowed(store.getState(),id,IS_DEMO))&&!(!coastalPlayerIntegrationDestinationAllowed(store.getState(),id,IS_DEMO)),
      context:()=>JSON.stringify({mode:IS_DEMO?'demo':'normal',profile:this.openingSave.profile,facts:this.openingSave.facts,ending:store.getState().oasisJourney.campaign,leafRevisions:Object.entries(store.getState().oasisJourney).map(([key,value])=>[key,value?.revision??value?.main?.revision??null]),profession:store.getState().professionDepth?.revision,focus:store.getState().focusJourneys?.revision}),
      project:id=>this.campaignStreamingProject(id),
      emitReady:value=>EventBus.emit(EVENTS.OPENING_READY,value),onFailure:message=>EventBus.emit(EVENTS.OPENING_LOAD_FAILED,{message:message+'. Your previous place is retained.'})
    });

    this.frozen = false; this.displays = []; this.nextInteraction = null;
    this.timeSystem = new TimeSystem(this);
    this.runToggle = false;
    this.keys = this.input.keyboard.addKeys('UP,DOWN,LEFT,RIGHT,W,A,S,D,SPACE,SHIFT');
    this.input.on('pointerdown', (pointer) => this.tap(Math.floor(pointer.worldX / 16), Math.floor(pointer.worldY / 16)));
    this.commandHandler = ({ command, map, position, path }) => {
      if(this.worldStreamingDisposed)return;
      if(command==='freeze'||command==='travel')this.controllerAccess?.reset();
      if(this.worldStreamingBusy&&(command==='close'||command==='freeze')){this.worldStreamingResumeFrozen=command==='freeze';return;}
      if(this.worldStreamingBusy&&command!=='travel')return;
      if((this.worldEntryPending||this.placeTransition?.blocksInput)&&!['close','freeze','travel'].includes(command))return;
      if(command==='profession-depth-guide'){this.frozen=false;this.lastInteraction=null;professionDepthCompletePreviewGuide(this,path,professionDepthCompletePreviewPlayer(store.getState(),{demo:IS_DEMO}).professionDepth);return;}
      if(this.postStoryLoading&&!this.map&&['close','freeze','talk','run','walk'].includes(command))return;
      if (command === 'close') { this.campaignStreamingRefreshFailureStamp=null;this.frozen = false; this.lastInteraction = null; this.refreshFacts(); this.refreshLife(); }
      if (command === 'freeze') { this.frozen = true; if(this.walker)this.walker.path = []; }
      if(command==='palace-ending-return'){const root=store.getState(),route=palaceEndingRegistrationContinueRoute(root,'return-to-earlier-worlds',IS_DEMO),physical=coastalPlayerIntegrationPhysical(this);if(!route||!coastalPlayerIntegrationPhysicalCurrent(root,physical,IS_DEMO))return;this.frozen=false;this.lastInteraction=null;this.tap(route.x,route.y);return;}
      if (command === 'talk') this.talk();
      if (command === 'run') this.runToggle = !this.runToggle;
      if (command === 'walk') this.runToggle = false;
      if (command === 'travel' && OPENING_PLACEMENTS.maps[map]) this.enter(map, position || OPENING_PLACEMENTS.maps[map].start);
    };
    this.controllerAccess=createCampaignCompleteControllerAccess(this);
    EventBus.on(EVENTS.OPENING_COMMAND, this.commandHandler);
    this.resizeHandler = () => this.fitCamera();
    this.scale.on('resize', this.resizeHandler);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.shutdown, this);
    this.animalWorkers=new AnimalCareWorkers(()=>store.getState(),()=>this.map&&this.walker?{map:this.map.id,walker:this.walker}:null,event=>store.dispatch(animalCareCommand(event)));
    this.harvestWorkers=new HarvestWorkers(()=>store.getState(),()=>this.map&&this.walker?{map:this.map.id,walker:this.walker}:null,event=>store.dispatch(harvestCommand(event)));
    this.workshopWorkers=new FarmWorkshopsWorkers(()=>store.getState(),()=>this.map&&this.walker?{map:this.map.id,walker:this.walker}:null,event=>store.dispatch(farmWorkshopsCommand(event)));
    this.campWorkers=Object.keys(BEDOUIN_WELCOME_IDS).every(id=>OPENING_PLACEMENTS.maps[id])?new BedouinWelcomeWorkers(()=>store.getState(),()=>this.map&&this.walker?{map:this.map.id,walker:this.walker}:null,(event,physical)=>store.dispatch(bedouinWelcomeCommand(event,physical)),()=>this.frozen||document.hidden,IS_DEMO):null;
    this.herdsWorkers=new BedouinHerdsWorkers(()=>store.getState(),()=>this.map&&this.walker?{map:this.map.id,walker:this.walker}:null,(event,physical)=>store.dispatch(bedouinHerdsCommand(event,physical)),()=>this.frozen||document.hidden,IS_DEMO);
    this.weaversWorkers=new BedouinWeaversWorkers(()=>store.getState(),()=>this.map&&this.walker?{map:this.map.id,walker:this.walker}:null,(event,physical)=>store.dispatch(bedouinWeaversCommand(event,physical)),()=>this.frozen||document.hidden,IS_DEMO);
    this.passGuide=new MountainPassGuide(()=>store.getState(),()=>this.map&&this.walker?{map:this.map.id,walker:this.walker}:null,(event,physical)=>store.dispatch(mountainPassCommand(event,physical)),()=>this.frozen||document.hidden,IS_DEMO);
    this.shelterWorkers=new MountainShelterWorkers(()=>store.getState(),()=>this.map&&this.walker?{map:this.map.id,walker:this.walker}:null,(event,physical)=>store.dispatch(mountainShelterCommand(event,physical)),()=>this.frozen||document.hidden,IS_DEMO);
    this.weatherWorkers=new MountainWeatherWorkers(()=>store.getState(),()=>this.map&&this.walker?{map:this.map.id,walker:this.walker}:null,(event,physical)=>store.dispatch(mountainWeatherCommand(event,physical)),()=>this.frozen||document.hidden,IS_DEMO);
    this.hearthWorkers=new MountainHearthWorkers(()=>store.getState(),()=>this.map&&this.walker?{map:this.map.id,walker:this.walker}:null,(event,physical)=>store.dispatch(mountainHearthCommand(event,physical)),()=>this.frozen||document.hidden,IS_DEMO);
    this.healerWorkers=new MountainHealerWorkers(()=>store.getState(),()=>this.map&&this.walker?{map:this.map.id,walker:this.walker}:null,(event,physical)=>store.dispatch(mountainHealerCommand(event,physical)),()=>this.frozen||document.hidden,IS_DEMO);
    this.arrivalTraveller=new MountainArrivalTraveller(()=>store.getState(),()=>this.map&&this.walker?{map:this.map.id,walker:this.walker}:null,(event,physical)=>store.dispatch(mountainArrivalCommand(event,physical)),()=>this.frozen||document.hidden,IS_DEMO);
    this.departureCompanion=new BedouinDepartureCompanion(()=>store.getState(),()=>this.map&&this.walker?{map:this.map.id,walker:this.walker}:null,(event,physical)=>store.dispatch(bedouinDepartureCommand(event,physical)),()=>this.frozen||document.hidden,IS_DEMO);
    this.starsGuide=new BedouinStarsGuide(()=>store.getState(),()=>this.map&&this.walker?{map:this.map.id,walker:this.walker}:null,(event,physical)=>store.dispatch(bedouinStarsCommand(event,physical)),()=>this.frozen||document.hidden,IS_DEMO);
    this.storiesWorkers=new BedouinStoriesWorkers(()=>store.getState(),()=>this.map&&this.walker?{map:this.map.id,walker:this.walker}:null,(event,physical)=>store.dispatch(bedouinStoriesCommand(event,physical)),()=>this.frozen||document.hidden,IS_DEMO);
    this.storyConnectionParty=new CampaignCompleteStoryConnectionParty(this,()=>store.getState(),a=>store.dispatch(a),()=>storyConnectionPhysical(this,store.getState(),{demo:IS_DEMO}));
    storyConnectionReserveWorkers(this);
    const saved = this.openingSave;
    this.enter(OPENING_PLACEMENTS.maps[saved.map] ? saved.map : 'bedroom', saved.position);
  }
  refreshFacts() {
    const facts = this.openingSave.facts || {};
    if (this.factStamp !== JSON.stringify(facts)) this.enter(this.map.id, this.walker.position);
  }
  enterPrepared(id, position) {
    this.worldStreamingDeferredEffects=[];
    this.campaignStreamingRefreshFailureStamp=null;
    if(!professionDepthCompletePreviewWarpAllowed(this,id,store.getState(),{demo:IS_DEMO})){this.frozen=true;EventBus.emit(EVENTS.OPENING_INTERACT,{map:this.map?.id,id:'profession-ride-travel',gateMessage:'Return to the horse stand and dismount before travelling.'});return false;}
    if(!postStoryDestinationAllowed(store.getState(),id,IS_DEMO)){this.frozen=true;EventBus.emit(EVENTS.OPENING_INTERACT,{map:this.map?.id,id:'post-story-entry',gateMessage:'Complete the genuine eight-page manuscript story and its played ending before visiting this destination.'});return false;}


    if(!coastalPlayerIntegrationDestinationAllowed(store.getState(),id,IS_DEMO)){emit({gateMessage:'The genuine earlier Coastal account and trial are required before entering this place.'});return false;}
    if (['backlanes', 'groveentry', 'grovechannel', 'pondedge', 'salmahome', 'noorhome', 'hassanhome', 'northroad', 'datefarm', 'groveshelter', 'farmerhut', 'datestore', 'springpool', 'waterfallledge', 'reedbanks', 'caveentry', 'cavepool'].concat(Object.keys(SOUK_MAP_IDS),Object.keys(SCHOLARS_MAP_IDS)).includes(id)) this.worldStreamingDeferredEffects.push(()=>store.dispatch(startOasisLife(store.getState().time.totalGameMinutes)));
    const facts = this.openingSave.facts || {};
    const professionDepthParentmap = getOpeningMap(id, facts, store.getState().oasisLife, store.getState().villageLife, store.getState().oasisJourney);
    const map = storyConnectionProjectMap(professionDepthCompletePreviewMap(professionDepthParentmap,professionDepthCompletePreviewPlayer(store.getState(),{demo:IS_DEMO}).professionDepth),store.getState());
    const spawnBlocked=(x,y)=>Boolean(this.storyConnectionParty?.occupied(id,x,y))||Boolean(MOUNTAIN_PASS_IDS[id]&&this.passGuide?.occupied(id,x,y))||Boolean(MOUNTAIN_SHELTER_IDS[id]&&this.shelterWorkers?.occupied(id,x,y))||Boolean(MOUNTAIN_WEATHER_IDS[id]&&this.weatherWorkers?.occupied(id,x,y))||Boolean(MOUNTAIN_HEARTH_IDS[id]&&this.hearthWorkers?.occupied(id,x,y))||Boolean(MOUNTAIN_HEALER_IDS[id]&&this.healerWorkers?.occupied(id,x,y))||openingBlocked(map,x,y)||Boolean(BEDOUIN_HERDS_IDS[id]&&this.herdsWorkers?.occupied(id,x,y))||Boolean(BEDOUIN_WEAVERS_IDS[id]&&this.weaversWorkers?.occupied(id,x,y))||Boolean(BEDOUIN_STORIES_IDS[id]&&this.storiesWorkers?.occupied(id,x,y))||Boolean(BEDOUIN_STARS_IDS[id]&&this.starsGuide?.occupied(id,x,y))||Boolean(BEDOUIN_DEPARTURE_IDS[id]&&this.departureCompanion?.occupied(id,x,y))||Boolean(MOUNTAIN_ARRIVAL_IDS[id]&&this.arrivalTraveller?.occupied(id,x,y));
    const point=safeOpeningArrival(map,position,spawnBlocked,Boolean(MOUNTAIN_PASS_IDS[id]||MOUNTAIN_SHELTER_IDS[id]||MOUNTAIN_WEATHER_IDS[id]||MOUNTAIN_HEARTH_IDS[id]||MOUNTAIN_ARRIVAL_IDS[id]||MOUNTAIN_HEALER_IDS[id]));
    if (!point) { EventBus.emit(EVENTS.OPENING_LOAD_FAILED, { message: 'This opening place has no safe arrival. Your previous place is still saved.' }); return; }
    professionDepthCompletePreviewDestroy(this);
    this.focusJourneysBinding?.destroy();this.focusJourneysBinding=null;
    this.postStoryBinding?.destroy();this.postStoryBinding=null;
    for (const display of this.displays) display.destroy();
    campaignStreamingUsePeoplePages(this,map);
    this.displays = []; this.map = map; this.frozen = false; this.nextInteraction = null;
    this.factStamp = JSON.stringify(facts);
    this.groundArt = this.add.image(0, 0, `opening:ground:${id}${map.groundState === 'wet' ? ':wet' : ''}`).setOrigin(0).setDepth(-100);
    this.displays.push(this.groundArt); this.objectArts = new Map(); this.peopleArts = new Map();
    this.walker = new NativeGridWalker(point, (x, y) => Boolean(this.storyConnectionParty?.occupied(this.map.id,x,y))|| Boolean(MOUNTAIN_PASS_IDS[this.map.id]&&this.passGuide?.occupied(this.map.id,x,y))||Boolean(MOUNTAIN_SHELTER_IDS[this.map.id]&&this.shelterWorkers?.occupied(this.map.id,x,y))||Boolean(MOUNTAIN_WEATHER_IDS[this.map.id]&&this.weatherWorkers?.occupied(this.map.id,x,y))|| Boolean(MOUNTAIN_HEARTH_IDS[this.map.id]&&this.hearthWorkers?.occupied(this.map.id,x,y))|| Boolean(MOUNTAIN_HEALER_IDS[this.map.id]&&this.healerWorkers?.occupied(this.map.id,x,y))||openingBlocked(this.map, x, y, !this.workers&&!ANIMAL_CARE_IDS[this.map.id]&&!FARM_WORKSHOPS_IDS[this.map.id]&&!HARVEST_IDS[this.map.id]&&!BEDOUIN_WELCOME_IDS[this.map.id]) || Boolean(this.workers?.occupied(x, y)) || Boolean(ANIMAL_CARE_IDS[this.map.id]&&this.animalWorkers?.occupied(this.map.id,x,y)) || Boolean(FARM_WORKSHOPS_IDS[this.map.id]&&this.workshopWorkers?.occupied(this.map.id,x,y)) || Boolean(HARVEST_IDS[this.map.id]&&this.harvestWorkers?.occupied(this.map.id,x,y)) || Boolean(BEDOUIN_WELCOME_IDS[this.map.id]&&this.campWorkers?.occupied(this.map.id,x,y)) || Boolean(BEDOUIN_HERDS_IDS[this.map.id]&&this.herdsWorkers?.occupied(this.map.id,x,y)) || Boolean(BEDOUIN_WEAVERS_IDS[this.map.id]&&this.weaversWorkers?.occupied(this.map.id,x,y)) || Boolean(BEDOUIN_STORIES_IDS[this.map.id]&&this.storiesWorkers?.occupied(this.map.id,x,y)) || Boolean(BEDOUIN_STARS_IDS[this.map.id]&&this.starsGuide?.occupied(this.map.id,x,y)) || Boolean(BEDOUIN_DEPARTURE_IDS[this.map.id]&&this.departureCompanion?.occupied(this.map.id,x,y))||Boolean(MOUNTAIN_ARRIVAL_IDS[this.map.id]&&this.arrivalTraveller?.occupied(this.map.id,x,y)), (arrived, movement) => this.arrived(arrived, movement), (from, direction) => roadTransition(this.map, from, direction));
    this.createPeople(map);
    this.drawMapObjects(map);
    this.postStoryBinding=postStoryDestination(id)?postStoryBindScene(this,store):null;
    this.focusJourneysBinding=focusJourneysCompleteBind(this,()=>store.getState(),{demo:IS_DEMO});
    this.playerArt = this.add.image(point.x * 16, point.y * 16 - 8, 'opening:people', directionRows[point.dir] * 4).setOrigin(0);
    this.breadArt = this.add.image(0, 0, 'opening:bread').setOrigin(0).setVisible(Boolean(facts.bread && !facts.delivered));
    this.harvestArt = this.add.image(0, 0, 'opening:date-basket').setOrigin(0).setVisible(false);
    this.honeyArt = this.add.image(0,0,'opening:souk-honey-order').setOrigin(0).setVisible(false);
    this.waterArt = this.add.image(0, 0, 'opening:carried-water').setOrigin(0).setVisible(false);
    this.farmProduceArt=this.add.image(0,0,'opening:farm-village-carried-produce').setOrigin(0).setVisible(false);
    this.orchardArt=this.add.image(0,0,'opening:orchard-carried-apples').setOrigin(0).setVisible(false);
    this.workshopArt=this.add.image(0,0,'opening:farm-workshops-held-wheat').setOrigin(0).setVisible(false);
    this.displays.push(this.workshopArt,this.playerArt, this.breadArt, this.waterArt, this.harvestArt, this.honeyArt,this.farmProduceArt,this.orchardArt);
    this.herdsFeedArt=BEDOUIN_HERDS_IDS[id]?this.add.image(0,0,'opening:camp-herds-held-feed').setOrigin(0).setVisible(false):null;
    if(this.herdsFeedArt)this.displays.push(this.herdsFeedArt);
    this.weaversCargoArt=BEDOUIN_WEAVERS_IDS[id]?this.add.image(0,0,'opening:camp-weavers-held-thread-wool').setOrigin(0).setVisible(false):null;
    if(this.weaversCargoArt)this.displays.push(this.weaversCargoArt);
    this.passBookArt=MOUNTAIN_PASS_IDS[id]?this.add.image(0,0,'opening:pass-held-route-book').setOrigin(0).setVisible(false):null;
    if(this.passBookArt)this.displays.push(this.passBookArt);
    this.shelterCargoArts=new Map();
    if(MOUNTAIN_SHELTER_IDS[id])for(const role of Object.keys(MOUNTAIN_SHELTER_ACTORS)){const art=this.add.image(0,0,'opening:shelter-held-curtain').setOrigin(0).setVisible(false);this.shelterCargoArts.set(role,art);this.displays.push(art);}
    this.weatherCargoArts=new Map();
    if(MOUNTAIN_WEATHER_IDS[id])for(const role of Object.keys(MOUNTAIN_WEATHER_ACTORS)){const art=this.add.image(0,0,'opening:weather-held-vessel-empty').setOrigin(0).setVisible(false);this.weatherCargoArts.set(role,art);this.displays.push(art);}
    this.hearthCargoArts=new Map();
    if(MOUNTAIN_HEARTH_IDS[id])for(const role of Object.keys(MOUNTAIN_HEARTH_ACTORS)){const art=this.add.image(0,0,'opening:hearth-held-tray-empty').setOrigin(0).setVisible(false);this.hearthCargoArts.set(role,art);this.displays.push(art);}
    this.healerTowelArt=MOUNTAIN_HEALER_IDS[id]?this.add.image(0,0,'opening:healer-held-towel').setOrigin(0).setVisible(false):null;
    if(this.healerTowelArt)this.displays.push(this.healerTowelArt);
    this.coastalPlayerIntegrationCargoArt=COASTAL_PLAYER_INTEGRATION_IDS[id]?this.add.image(0,0,'opening:table').setOrigin(0).setVisible(false):null;
    if(this.coastalPlayerIntegrationCargoArt)this.displays.push(this.coastalPlayerIntegrationCargoArt);
    this.coastalBoatyardCargoArt=COASTAL_BOATYARD_IDS[id]?this.add.image(0,0,'opening:coastalBoatyard-kit-held').setOrigin(0).setVisible(false):null;
    if(this.coastalBoatyardCargoArt)this.displays.push(this.coastalBoatyardCargoArt);
    this.coastalArrivalCargoArt=COASTAL_ARRIVAL_IDS[id]?this.add.image(0,0,'opening:coastal-arrival-crate').setOrigin(0).setVisible(false):null;
    if(this.coastalArrivalCargoArt)this.displays.push(this.coastalArrivalCargoArt);
    this.departurePlayerCargoArt=BEDOUIN_DEPARTURE_IDS[id]?this.add.image(0,0,'opening:camp-departure-held-blue').setOrigin(0).setVisible(false):null;
    this.departureCompanionCargoArt=BEDOUIN_DEPARTURE_IDS[id]?this.add.image(0,0,'opening:camp-departure-held-green').setOrigin(0).setVisible(false):null;
    if(this.departurePlayerCargoArt)this.displays.push(this.departurePlayerCargoArt,this.departureCompanionCargoArt);
    this.drawMountainPassPeople(); this.drawMountainShelterPeople(); this.drawMountainWeatherPeople(); this.drawMountainHearthPeople(); this.drawMountainHealerPeople(); this.drawMountainArrivalPeople(); this.drawDepartureWork(); this.drawStarsPeople(); this.drawStoriesPeople(); this.drawWeaversWork();
    this.drawHerdsWork();
    professionDepthCompletePreviewBind(this,()=>store.getState(),{demo:IS_DEMO});
    this.storyConnectionParty?.attach();this.fitCamera(); this.drawPlayer();
    return {map:id,position:point,name:map.name};
  }
  campaignStreamingPictureHints(id) {
    const keys=[];
    keys.push("opening:people");
    keys.push("opening:bread");
    keys.push("opening:date-basket");
    keys.push("opening:souk-honey-order");
    keys.push("opening:carried-water");
    keys.push("opening:farm-village-carried-produce");
    keys.push("opening:orchard-carried-apples");
    keys.push("opening:farm-workshops-held-wheat");
    if((BEDOUIN_HERDS_IDS[id]))keys.push("opening:camp-herds-held-feed");
    if((BEDOUIN_WEAVERS_IDS[id]))keys.push("opening:camp-weavers-held-thread-wool");
    if((MOUNTAIN_PASS_IDS[id]))keys.push("opening:pass-held-route-book");
    if((MOUNTAIN_SHELTER_IDS[id]))keys.push("opening:shelter-held-curtain");
    if((MOUNTAIN_WEATHER_IDS[id]))keys.push("opening:weather-held-vessel-empty");
    if((MOUNTAIN_HEARTH_IDS[id]))keys.push("opening:hearth-held-tray-empty");
    if((MOUNTAIN_HEALER_IDS[id]))keys.push("opening:healer-held-towel");
    if((COASTAL_PLAYER_INTEGRATION_IDS[id]))keys.push("opening:table");
    if((COASTAL_BOATYARD_IDS[id]))keys.push("opening:coastalBoatyard-kit-held");
    if((COASTAL_ARRIVAL_IDS[id]))keys.push("opening:coastal-arrival-crate");
    if((BEDOUIN_DEPARTURE_IDS[id]))keys.push("opening:camp-departure-held-blue");
    if((BEDOUIN_DEPARTURE_IDS[id]))keys.push("opening:camp-departure-held-green");
    keys.push(...["opening:bread","opening:bread-order","opening:farm-workshops-held-","opening:orchard-carried-"]);
    if(postStoryDestination(id)?.key==='seaOfInk')keys.push('opening:seaOfInk-held-');
    if(postStoryDestination(id)?.key==='merchantsIsland')keys.push('opening:merchantsIsland-held-');
    keys.push('opening:focusJourneys-carry');
    const profession=professionDepthCompletePreviewPlayer(store.getState(),{demo:IS_DEMO});
    const rigAssets=campaignStreamingProfessionRigAssets(id,profession?.professionDepth);
    if(!Array.isArray(rigAssets))throw Error('Actual registered profession map is required');
    keys.push(...rigAssets.map(asset=>'opening:'+asset));
    return [...new Set(keys)];
  }
  campaignStreamingProject(id) {
    const facts = this.openingSave.facts || {};
    const professionDepthParentmap = getOpeningMap(id, facts, store.getState().oasisLife, store.getState().villageLife, store.getState().oasisJourney);
    const map = storyConnectionProjectMap(professionDepthCompletePreviewMap(professionDepthParentmap,professionDepthCompletePreviewPlayer(store.getState(),{demo:IS_DEMO}).professionDepth),store.getState());
    return map;
  }
  enter(id,position) {
    const revision=++this.worldEntryRevision;
    this.worldEntryPending=true;
    this.controllerAccess?.reset();
    return this.worldStreaming.gate.enter(this,id,position).catch(error=>{if(!this.worldStreamingDisposed)EventBus.emit(EVENTS.OPENING_LOAD_FAILED,{message:error.message+'. Your previous place and progress are retained.'});return false;}).finally(()=>{if(revision===this.worldEntryRevision)this.worldEntryPending=false;});
  }
  createPeople(map) {
    for (const art of this.peopleArts.values()) art.destroy();
    this.peopleArts.clear();
    this.workers = map.workplaces ? new NativeWorkers(map, map.people.filter(person=>person.id!=='storyConnection-party'), () => this.walker, (id, position) => {
      const person = this.map.people.find((item) => item.id === id);
      if (person) Object.assign(person, position);
      store.dispatch(saveOasisWorker({ id, position }));
    }) : null;
    storyConnectionReserveWorkers(this);
    for (const person of map.people) {
      const art = this.add.image(person.xPx, person.yPx, person.poseAsset?`opening:${person.poseAsset}`:'opening:people', person.poseAsset?(OPENING_PLACEMENTS.assets[person.poseAsset].frames>1?0:undefined):person.frame).setOrigin(0).setDepth(person.depth);
      this.peopleArts.set(person.id, art); this.displays.push(art);
      const walker = this.workers?.walkers.get(person.id);
      if (walker) Object.assign(person, walker.position);
    }
  }
  drawCampPeople() {
    if(!BEDOUIN_WELCOME_IDS[this.map?.id])return;
    const reduced=store.getState().settings.reducedMotion||this.motionQuery.matches;
    for(const person of this.map.people){
      const d=this.presentationDisplay(this.campWorkers?.display(person.id,this.map.id)||{x:person.x,y:person.y,dir:person.dir,frame:0});
      const art=this.peopleArts.get(person.id);if(!art)continue;
      const x=Math.round(d.x*16),y=Math.round(d.y*16)-8,pose=person.poseAsset;
      const frame=pose?(OPENING_PLACEMENTS.assets[pose].frames>1?(reduced?0:d.poseFrame||0):undefined):OPENING_PLACEMENTS.peopleRows.indexOf(person.look)*16+directionRows[d.dir]*4+d.frame;
      art.setTexture(pose?`opening:${pose}`:'opening:people',frame).setPosition(x,y).setDepth(y+24);
    }
  }
  drawMountainPassPeople() {
    if(!MOUNTAIN_PASS_IDS[this.map?.id])return;
    const reduced=store.getState().settings.reducedMotion||this.motionQuery.matches;
    this.passBookArt?.setVisible(false);
    for(const person of this.map.people){
      const d=(person.id===MOUNTAIN_PASS_GUIDE.person&&this.passGuide?.displayGuide(this.map.id))||person,art=this.peopleArts.get(person.id);if(!art)continue;
      const frame=OPENING_PLACEMENTS.peopleRows.indexOf(person.look)*16+directionRows[d.dir]*4+(reduced?0:d.frame||0);
      const x=Math.round(d.x*16),y=Math.round(d.y*16)-8,depth=Math.round((d.y+1)*16);
      art.setTexture('opening:people',frame).setPosition(x,y).setDepth(depth);
      if(this.passBookArt&&person.carryAsset){const grip=PASS_HELD_GRIPS[d.dir];this.passBookArt.setPosition(x+grip.x,y+grip.y).setDepth(depth+(grip.behind?-1:1)).setVisible(true);}
    }
  }
  drawMountainShelterPeople() {
    if(!MOUNTAIN_SHELTER_IDS[this.map?.id])return;
    const reduced=store.getState().settings.reducedMotion||this.motionQuery.matches;
    for(const [role,cargo] of this.shelterCargoArts||[])cargo.setVisible(false);
    for(const person of this.map.people){
      const role=Object.keys(MOUNTAIN_SHELTER_ACTORS).find(role=>MOUNTAIN_SHELTER_ACTORS[role].person===person.id);
      const d=(role&&this.shelterWorkers?.display(role,this.map.id))||person,art=this.peopleArts.get(person.id);if(!art)continue;
      const frame=OPENING_PLACEMENTS.peopleRows.indexOf(person.look)*16+directionRows[d.dir]*4+(reduced?0:d.frame||0);
      const x=Math.round(d.x*16),y=Math.round(d.y*16)-8,depth=Math.round((d.y+1)*16);
      art.setTexture('opening:people',frame).setPosition(x,y).setDepth(depth);
      const cargo=this.shelterCargoArts?.get(role);
      if(cargo&&person.carryAsset){const grip=SHELTER_HELD_GRIPS[d.dir];cargo.setTexture('opening:'+person.carryAsset).setPosition(x+grip.x,y+grip.y).setDepth(depth+(!grip.behind?1:-1)).setVisible(true);}
    }
  }
  drawMountainWeatherPeople() {
    if(!MOUNTAIN_WEATHER_IDS[this.map?.id])return;
    const reduced=store.getState().settings.reducedMotion||this.motionQuery.matches;
    for(const [role,cargo] of this.weatherCargoArts||[])cargo.setVisible(false);
    for(const person of this.map.people){
      const role=Object.keys(MOUNTAIN_WEATHER_ACTORS).find(role=>MOUNTAIN_WEATHER_ACTORS[role].person===person.id);
      const d=(role&&this.weatherWorkers?.display(role,this.map.id))||person,art=this.peopleArts.get(person.id);if(!art)continue;
      const frame=OPENING_PLACEMENTS.peopleRows.indexOf(person.look)*16+directionRows[d.dir]*4+(reduced?0:d.frame||0);
      const x=Math.round(d.x*16),y=Math.round(d.y*16)-8,depth=Math.round((d.y+1)*16);
      art.setTexture('opening:people',frame).setPosition(x,y).setDepth(depth);
      const cargo=this.weatherCargoArts?.get(role);
      if(cargo&&person.carryAsset){const grip=WEATHER_WORK_GRIPS[d.dir];cargo.setTexture('opening:'+person.carryAsset).setPosition(x+grip.x,y+grip.y).setDepth(depth+(grip.layer==='front'?1:-1)).setVisible(true);}
    }
  }
  drawMountainHearthPeople() {
    if(!MOUNTAIN_HEARTH_IDS[this.map?.id])return;
    const reduced=store.getState().settings.reducedMotion||this.motionQuery.matches;
    for(const [role,cargo] of this.hearthCargoArts||[])cargo.setVisible(false);
    for(const person of this.map.people){
      const role=Object.keys(MOUNTAIN_HEARTH_ACTORS).find(role=>MOUNTAIN_HEARTH_ACTORS[role].person===person.id);
      const d=(role&&this.hearthWorkers?.display(role,this.map.id))||person,art=this.peopleArts.get(person.id);if(!art)continue;
      const frame=OPENING_PLACEMENTS.peopleRows.indexOf(person.look)*16+directionRows[d.dir]*4+(reduced?0:d.frame||0);
      const x=Math.round(d.x*16),y=Math.round(d.y*16)-8,depth=Math.round((d.y+1)*16);
      art.setTexture('opening:people',frame).setPosition(x,y).setDepth(depth);
      const cargo=this.hearthCargoArts?.get(role);
      if(cargo&&person.carryAsset){const grip=HEARTH_WORK_GRIPS[d.dir];cargo.setTexture('opening:'+person.carryAsset).setPosition(x+grip.x,y+grip.y).setDepth(depth+(grip.layer==='front'?1:-1)).setVisible(true);}
    }
  }
  drawMountainHealerPeople() {
    if(!MOUNTAIN_HEALER_IDS[this.map?.id])return;
    const reduced=store.getState().settings.reducedMotion||this.motionQuery.matches;
    const work=store.getState().oasisJourney.mountainHealer.work;
    const carrier=this.map.people.find(p=>p.id===MOUNTAIN_HEALER_ACTORS.steward.person);
    this.healerTowelArt?.setVisible(Boolean(carrier&&work.towel.carried));
    for(const person of this.map.people){
      const role=Object.keys(MOUNTAIN_HEALER_ACTORS).find(role=>MOUNTAIN_HEALER_ACTORS[role].person===person.id);
      const d=role?this.healerWorkers?.display(role,this.map.id)||person:person,art=this.peopleArts.get(person.id);if(!art)continue;
      const pose=person.poseAsset,frame=pose?undefined:OPENING_PLACEMENTS.peopleRows.indexOf(person.look)*16+directionRows[d.dir]*4+(reduced?0:d.frame||0);
      const x=Math.round(d.x*16),y=Math.round(d.y*16)+(person.poseOffsetY??-8),depth=Math.round((d.y+1)*16);
      art.setTexture(pose?`opening:${pose}`:'opening:people',frame).setPosition(x,y).setDepth(depth);
      if(role==='steward'&&work.towel.carried){const g=HEALER_TOWEL_GRIPS[d.dir];this.healerTowelArt?.setPosition(x+g.x,y+g.y).setDepth(depth+(g.layer==='front'?1:-1));}
    }
  }
  drawMountainArrivalPeople() {
    if(!MOUNTAIN_ARRIVAL_IDS[this.map?.id])return;
    const reduced=store.getState().settings.reducedMotion||this.motionQuery.matches;
    for(const person of this.map.people){
      const d=person.id==='ridgekamaltraveller'?(this.arrivalTraveller?.displayTraveller(this.map.id)||person):person,art=this.peopleArts.get(person.id);if(!art)continue;
      const pose=person.poseAsset,frame=pose?undefined:OPENING_PLACEMENTS.peopleRows.indexOf(person.look)*16+directionRows[d.dir]*4+(reduced?0:d.frame||0);
      art.setTexture(pose?`opening:${pose}`:'opening:people',frame).setPosition(Math.round(d.x*16),Math.round(d.y*16)+(person.poseOffsetY??-8)).setDepth(Math.round((d.y+1)*16));
    }
  }
  drawDepartureWork() {
    if(!BEDOUIN_DEPARTURE_IDS[this.map?.id])return;
    const reduced=store.getState().settings.reducedMotion||this.motionQuery.matches;
    const work=store.getState().oasisJourney.campDeparture.work;
    const person=this.map.people.find(p=>p.id==='muradcompanion');
    const pose=person&&(this.departureCompanion?.displayCompanion(this.map.id)||{...person,frame:0});
    const carry=pose?departureCarry(work,'companion',pose.dir,reduced?0:pose.frame||0):{};
    this.departureCompanionCargoArt?.setVisible(Boolean(carry.carryAsset));
    for(const p of this.map.people){
      const d=p.id==='muradcompanion'?pose||{...p,frame:0}:{...p,frame:0};
      const x=Math.round(d.x*16),y=Math.round(d.y*16)-8;
      this.peopleArts.get(p.id)?.setTexture('opening:people',OPENING_PLACEMENTS.peopleRows.indexOf(p.look)*16+directionRows[d.dir]*4+(reduced?0:d.frame||0)).setPosition(x,y).setDepth(y+24);
      if(p.id==='muradcompanion'&&carry.carryAsset){const g=carry.carryGrip;this.departureCompanionCargoArt.setTexture('opening:'+carry.carryAsset).setPosition(x+g.x,y+g.y).setDepth(y+24+(g.layer==='front'?1:-1));}
    }
  }
  drawStarsPeople() {
    if(!BEDOUIN_STARS_IDS[this.map?.id])return;
    const reduced=store.getState().settings.reducedMotion||this.motionQuery.matches;
    for(const person of this.map.people){
      const d=person.id==='mahdiguide'?this.starsGuide?.displayGuide(this.map.id)||{...person,frame:0}:{...person,frame:0};
      const x=Math.round(d.x*16),y=Math.round(d.y*16)-8;
      const frame=OPENING_PLACEMENTS.peopleRows.indexOf(person.look)*16+directionRows[d.dir]*4+(reduced?0:d.frame);
      this.peopleArts.get(person.id)?.setTexture('opening:people',frame).setPosition(x,y).setDepth(y+24);
    }
  }
  drawStoriesPeople() {
    if(!BEDOUIN_STORIES_IDS[this.map?.id])return;
    const reduced=store.getState().settings.reducedMotion||this.motionQuery.matches;
    for(const person of this.map.people){
      const d=this.storiesWorkers?.displayActor(person.id,this.map.id)||{...person,frame:0};
      const x=Math.round(d.x*16),y=Math.round(d.y*16)-8;
      const frame=OPENING_PLACEMENTS.peopleRows.indexOf(person.look)*16+directionRows[d.dir]*4+(reduced?0:d.frame);
      this.peopleArts.get(person.id)?.setTexture('opening:people',frame).setPosition(x,y).setDepth(y+24);
    }
  }
  drawWeaversWork() {
    if(!BEDOUIN_WEAVERS_IDS[this.map?.id])return;
    const reduced=store.getState().settings.reducedMotion||this.motionQuery.matches;
    const person=this.map.people.find(p=>p.id==='haniyaweaver');
    const d=person&&(this.weaversWorkers?.displayWorker(this.map.id)||{...person,frame:0,poseFrame:0});
    this.weaversCargoArt?.setVisible(Boolean(d?.carryAsset));
    if(!d)return;
    const x=Math.round(d.x*16),y=Math.round(d.y*16)-8;
    const frame=d.poseAsset?(reduced?0:d.poseFrame||0):OPENING_PLACEMENTS.peopleRows.indexOf(person.look)*16+directionRows[d.dir]*4+(reduced?0:d.frame);
    this.peopleArts.get(person.id)?.setTexture(d.poseAsset?'opening:'+d.poseAsset:'opening:people',frame).setPosition(x,y).setDepth(y+24);
    if(d.carryAsset){const grip=reduced?bedouinWeaversCarry(this.weaversWorkers.work(),d.dir,0).carryGrip:d.carryGrip;this.weaversCargoArt?.setTexture('opening:'+d.carryAsset).setPosition(x+grip.x,y+grip.y).setDepth(y+24+(grip.layer==='front'?1:-1));}
  }
  drawHerdsWork() {
    if(!BEDOUIN_HERDS_IDS[this.map?.id])return;
    const reduced=store.getState().settings.reducedMotion||this.motionQuery.matches;
    const person=this.map.people.find(p=>p.id==='sahlaherder');
    const d=person&&(this.herdsWorkers?.displayWorker(this.map.id)||{...person,frame:0});
    this.herdsFeedArt?.setVisible(Boolean(d?.carryAsset));
    if(d){
      const x=Math.round(d.x*16),y=Math.round(d.y*16)-8,frame=reduced?0:d.frame;
      this.peopleArts.get(person.id)?.setTexture('opening:people',OPENING_PLACEMENTS.peopleRows.indexOf(person.look)*16+directionRows[d.dir]*4+frame).setPosition(x,y).setDepth(y+24);
      if(d.carryAsset){
        const grip=reduced?bedouinHerdsCarry(this.herdsWorkers.work(),d.dir,0).carryGrip:d.carryGrip;
        this.herdsFeedArt?.setTexture('opening:'+d.carryAsset).setPosition(x+grip.x,y+grip.y).setDepth(y+24+(grip.layer==='front'?1:-1));
      }
    }
    for(const sprite of this.map.sprites.filter(p=>p.herdMember)){
      const a=this.herdsWorkers?.displayAnimal(sprite.objectId,this.map.id);if(!a)continue;
      const x=Math.round(a.x*16),feet=Math.round((a.y+1)*16);
      this.objectArts.get(sprite.id)?.setTexture('opening:'+a.asset,reduced?0:a.nativeFrame).setPosition(x,feet-32).setDepth(feet);
    }
  }
  drawMapObjects(map) {
    const ids = new Set(map.sprites.map((item) => item.id));
    for (const [id, art] of this.objectArts) if (!ids.has(id)) { art.destroy(); this.objectArts.delete(id); }
    for (const item of map.sprites) {
      let sprite = this.objectArts.get(item.id);
      if (!sprite) { sprite = this.add.image(0, 0, `opening:${item.asset}`, 0).setOrigin(0); this.objectArts.set(item.id, sprite); this.displays.push(sprite); }
      sprite.setTexture(`opening:${item.asset}`, 0).setPosition(item.x, item.y).setDepth(item.depth);
    }
    this.displays = this.displays.filter((display) => display.scene);
  }
  refreshLife() {
    if (!this.map) return;
    const state=store.getState(), life=state.oasisLife, town=life.town;
    const stamp=this.lifeStampFor(state,professionDepthCompletePreviewPlayer(state,{demo:IS_DEMO}).professionDepth.revision,town&&householdBreadServed(town,life.deliveryMinute));
    if (stamp === this.lifeStamp) return;
    if(stamp===this.campaignStreamingRefreshFailureStamp)return;
    const professionDepthParentupdated = getOpeningMap(this.map.id, this.openingSave.facts, life, store.getState().villageLife, store.getState().oasisJourney);
    const updated = storyConnectionProjectMap(professionDepthCompletePreviewMap(professionDepthParentupdated,professionDepthCompletePreviewPlayer(store.getState(),{demo:IS_DEMO}).professionDepth),store.getState());
    try{if(this.worldStreaming.requiresPictures(updated)){this.enter(this.map.id,this.walker.position).then(receipt=>{if(!receipt)this.campaignStreamingRefreshFailureStamp=stamp;});return;}}catch(error){this.campaignStreamingRefreshFailureStamp=stamp;this.frozen=true;EventBus.emit(EVENTS.OPENING_LOAD_FAILED,{message:error.message+'. Your previous place is retained.'});return;}
    this.lifeStamp=stamp;
    this.drawMapObjects(updated); this.groundArt.setTexture(`opening:ground:${this.map.id}${updated.groundState === 'wet' ? ':wet' : ''}`);
    if (updated.people.map((person) => person.id).join() !== this.map.people.map((person) => person.id).join()) { this.map.people = updated.people; this.createPeople(this.map); }
    else this.map.people = updated.people;
    this.map.supports = updated.supports;
    this.map.sprites = updated.sprites;
    this.map.interactions = updated.interactions;
    this.map.collision = updated.collision;
    this.map.groundState = updated.groundState;
    this.drawCampPeople();
    this.drawMountainPassPeople(); this.drawMountainShelterPeople(); this.drawMountainWeatherPeople(); this.drawMountainHearthPeople(); this.drawMountainHealerPeople(); this.drawMountainArrivalPeople(); this.drawDepartureWork(); this.drawStarsPeople(); this.drawStoriesPeople(); this.drawWeaversWork();
    this.drawHerdsWork();
  }
  fitCamera() {
    if (!this.map) return;
    const zoom = Math.max(2, Math.min(4, Math.floor(Math.min(this.scale.width / 320, this.scale.height / 192))));
    this.cameras.main.setBackgroundColor(OPENING_PLACEMENTS.palette.void).setZoom(zoom).setRoundPixels(true);
    this.drawPlayer();
  }
  presentationDisplay(display) {
    return campaignCompletePresentationDisplay(display, Boolean(store.getState().settings.reducedMotion || this.motionQuery.matches));
  }
  drawPlayer() {
    this.storyConnectionParty?.draw();
    postStoryDrawCarry(this,store.getState());
    this.focusJourneysBinding?.draw();
    if (!this.walker || !this.playerArt) return;
    const display = this.presentationDisplay(this.walker.display), direction = this.walker.position.dir;
    const x = Math.round(display.x * 16), groundY = Math.round(display.y * 16) - 8, y = groundY - display.lift;
    this.playerArt.setPosition(x, y).setFrame(directionRows[direction] * 4 + display.frame).setDepth(groundY + 24);
    if(this.coastalPlayerIntegrationCargoArt)coastalPlayerIntegrationDrawCarry(this,this.coastalPlayerIntegrationCargoArt,store.getState().oasisJourney);
    if(this.coastalBoatyardCargoArt)coastalBoatyardDrawCarry(this,this.coastalBoatyardCargoArt,store.getState().oasisJourney.coastalBoatyard.work);
    const coastalCarry=COASTAL_ARRIVAL_IDS[this.map.id]?coastalArrivalPlayerCarry(store.getState().oasisJourney.coastalArrival?.work,direction):null;
    this.coastalArrivalCargoArt?.setVisible(Boolean(coastalCarry));
    if(coastalCarry){const g=coastalCarry.carryGrip;this.coastalArrivalCargoArt.setTexture('opening:'+coastalCarry.carryAsset).setPosition(x+g.x,y+g.y).setDepth(this.playerArt.depth+(g.layer==='front'?1:-1));}
    const departure=store.getState().oasisJourney.campDeparture?.work;
    const carried=departure&&BEDOUIN_DEPARTURE_IDS[this.map.id]?departureCarry(departure,'player',direction,display.frame):{};
    this.departurePlayerCargoArt?.setVisible(Boolean(carried.carryAsset));
    if(carried.carryAsset){const g=carried.carryGrip;this.departurePlayerCargoArt.setTexture('opening:'+carried.carryAsset).setPosition(x+g.x,y+g.y).setDepth(this.playerArt.depth+(g.layer==='front'?1:-1));}
    const town = store.getState().oasisLife.town, facts = this.openingSave.facts;
    const grip = (town?.bag.bread ? OPENING_PLACEMENTS.orderGrips : OPENING_PLACEMENTS.breadGrips)[direction][display.frame];
    const breadTexture = town?.bag.bread ? 'opening:bread-order' : 'opening:bread';
    if (this.breadArt.texture.key !== breadTexture) this.breadArt.setTexture(breadTexture);
    this.breadArt.setPosition(x + grip.x, y + grip.y).setDepth(this.playerArt.depth + (grip.layer === 'front' ? 1 : -1));
    const workshopCargo=farmWorkshopsCargo(store.getState().oasisJourney.farmWorkshops),hasWorkshop=Boolean(workshopCargo);
    const workshopItem={'wheat-parcel':'wheat','flour-parcel':'flour',plank:'planks','empty-seed-tray':'tray'}[workshopCargo?.item]||'wheat';
    const workshopGrip=OPENING_PLACEMENTS.farmWorkshopsGrips[workshopItem][direction][display.frame];
    this.workshopArt.setTexture('opening:farm-workshops-held-'+workshopItem).setPosition(x+workshopGrip.x,y+workshopGrip.y).setDepth(this.playerArt.depth+(workshopGrip.layer==='front'?1:-1)).setVisible(hasWorkshop);
    const orchardCargo=store.getState().oasisJourney.orchard?.carried,hasOrchard=!hasWorkshop&&Boolean(orchardCargo);
    const orchardGrip=OPENING_PLACEMENTS.orchardBasketGrips[direction][display.frame];
    const orchardTexture='opening:orchard-carried-'+(orchardCargo?.id==='kitchen'?'grapes':'apples');
    if(this.orchardArt.texture.key!==orchardTexture)this.orchardArt.setTexture(orchardTexture);
    this.orchardArt.setPosition(x+orchardGrip.x,y+orchardGrip.y).setDepth(this.playerArt.depth+(orchardGrip.layer==='front'?1:-1)).setVisible(hasOrchard);
    const hasFarm=!hasWorkshop&&!hasOrchard&&Boolean(store.getState().oasisJourney.farmVillage?.carried);
    const hasBread = !hasWorkshop && !hasOrchard && !hasFarm && Boolean(facts.bread && !facts.delivered || town?.bag.bread);
    this.breadArt.setVisible(hasBread);
    const farmGrip=OPENING_PLACEMENTS.farmProduceGrips[direction][display.frame];
    this.farmProduceArt.setPosition(x+farmGrip.x,y+farmGrip.y).setDepth(this.playerArt.depth+(farmGrip.layer==='front'?1:-1)).setVisible(hasFarm);
    const waterGrip = OPENING_PLACEMENTS.waterGrips[direction][display.frame];
    this.waterArt.setPosition(x + waterGrip.x, y + waterGrip.y).setDepth(this.playerArt.depth + (waterGrip.layer === 'front' ? 1 : -1)).setVisible(Boolean(!hasWorkshop && !hasOrchard && !hasFarm && !hasBread && (town?.bag.water || store.getState().oasisJourney.spring?.supply === 'carrying')));
    const harvestGrip = OPENING_PLACEMENTS.harvestGrips[direction][display.frame];
    this.harvestArt.setPosition(x + harvestGrip.x, y + harvestGrip.y).setDepth(this.playerArt.depth + (harvestGrip.layer === 'front' ? 1 : -1)).setVisible(Boolean(!hasWorkshop && !hasOrchard && !hasFarm && !hasBread && !town?.bag.water && store.getState().oasisJourney.spring?.supply !== 'carrying' && store.getState().oasisJourney.groves?.harvest.carried));
    const honeyGrip=OPENING_PLACEMENTS.honeyGrips[direction][display.frame];
    this.honeyArt.setPosition(x+honeyGrip.x,y+honeyGrip.y).setDepth(this.playerArt.depth+(honeyGrip.layer==='front'?1:-1)).setVisible(Boolean(!hasWorkshop && !hasOrchard&&!hasFarm&&!hasBread&&!this.waterArt.visible&&!this.harvestArt.visible&&store.getState().oasisJourney.souk?.phase==='carrying'));
    const camera=this.cameras.main,inset=COASTAL_PLAYER_INTEGRATION_IDS[this.map.id]||COASTAL_BOATYARD_IDS[this.map.id]||COASTAL_ARRIVAL_IDS[this.map.id]||MOUNTAIN_SCHOLAR_IDS[this.map.id]||MOUNTAIN_PASS_IDS[this.map.id]||BEDOUIN_WELCOME_IDS[this.map.id]||BEDOUIN_HERDS_IDS[this.map.id]||BEDOUIN_WEAVERS_IDS[this.map.id]||BEDOUIN_STORIES_IDS[this.map.id]||BEDOUIN_STARS_IDS[this.map.id]||BEDOUIN_DEPARTURE_IDS[this.map.id]||MOUNTAIN_SHELTER_IDS[this.map.id]||MOUNTAIN_WEATHER_IDS[this.map.id]||MOUNTAIN_HEARTH_IDS[this.map.id]||MOUNTAIN_ARRIVAL_IDS[this.map.id]||MOUNTAIN_HEALER_IDS[this.map.id]?this.guidanceInsetBottom||0:0;
    const focus=openingCameraFocus(this.map,display,this.scale.width,this.scale.height,camera.zoom,inset);
    camera.centerOn(focus.x,focus.y);
    professionDepthCompletePreviewDraw(this,store.getState(),{demo:IS_DEMO});
  }
  arrived(position, movement) {
    this.savePosition(this.map.id, position);
    if (this.map.id === 'northroad') store.dispatch(landRoadStep({ map: this.map.id, ...movement }));
    const portal = this.map.interactions.find((item) => item.warp && !item.locked && position.x === item.x && position.y === item.y);
    if (portal) { this.portal(portal); return; }
    if (!this.walker.path.length && this.nextInteraction) {
      const target = this.nextInteraction; this.nextInteraction = null; this.interact(target);
    }
  }
  targetAt(x, y) {
    const person = this.map.people.find((item) => item.x === x && item.y === y);
    if (person) return { ...person, kind: 'person', bounds: { x, y, width: 1, height: 1 } };
    if(MOUNTAIN_SHELTER_IDS[this.map.id]||MOUNTAIN_WEATHER_IDS[this.map.id]||MOUNTAIN_HEARTH_IDS[this.map.id]||MOUNTAIN_ARRIVAL_IDS[this.map.id]||MOUNTAIN_HEALER_IDS[this.map.id]){
      const seated=this.map.people.find(p=>p.poseAsset&&x*16+8>=p.xPx&&x*16+8<p.xPx+16&&y*16+8>=p.yPx&&y*16+8<p.yPx+24);
      if(seated)return {...seated,kind:'person',bounds:{x:seated.x,y:seated.y,width:1,height:1}};
    }
    const items = this.map.interactions.filter((item) => x >= item.bounds.x && y >= item.bounds.y && x < item.bounds.x + item.bounds.width && y < item.bounds.y + item.bounds.height);
    return items.find((item) => item.warp) || items.find((item) => item.kind === 'door') || items.find((item) => item.activity && item.on) || items.find((item) => item.activity) || items.find((item) => item.on) || items.find((item) => item.work) || items.find((item) => item.word || item.sign || item.teach) || items[0];
  }
  interact(target) {
    if (this.frozen || this.walker.motion || !target) return;
    if (target.warp && !target.locked) { this.portal(target); return; }
    if (target.kind === 'person') {
      const person = this.map.people.find((item) => item.id === target.id);
      if (!person && (MOUNTAIN_SHELTER_IDS[this.map.id]||MOUNTAIN_WEATHER_IDS[this.map.id]||MOUNTAIN_HEARTH_IDS[this.map.id]||MOUNTAIN_ARRIVAL_IDS[this.map.id]||MOUNTAIN_HEALER_IDS[this.map.id])) return;
      if (person && Math.abs(person.x - this.walker.position.x) + Math.abs(person.y - this.walker.position.y) > 1) { this.tap(person.x, person.y); return; }
    }
    if(target.bounds){
      const p=this.walker.position,b=target.bounds;
      const x=Math.max(b.x,Math.min(p.x,b.x+b.width-1)),y=Math.max(b.y,Math.min(p.y,b.y+b.height-1));
      if(Math.abs(x-p.x)+Math.abs(y-p.y)===1){p.dir=x<p.x?'left':x>p.x?'right':y<p.y?'up':'down';this.savePosition(this.map.id,p);this.drawPlayer();}
    }
    this.frozen = true;
    if (this.map.id === 'pondedge' && store.getState().villageLife.pond.heard && POND_WORDS.includes(target.word)) {
      store.dispatch(observePond({ selected: target.word, map: this.map.id, token: crypto.randomUUID(), at: Date.now() }));
      target = { ...target, activity: 'pond-result' };
    }
    this.lastInteraction = target;
    EventBus.emit(EVENTS.OPENING_INTERACT, { ...target, map: this.map.id });
  }
  portal(target) {
    if(target.warp&&!professionDepthCompletePreviewWarpAllowed(this,target.warp.to,store.getState(),{demo:IS_DEMO})){this.frozen=true;EventBus.emit(EVENTS.OPENING_INTERACT,{...target,map:this.map.id,gateMessage:'Return to the horse stand and dismount before travelling.'});return false;}
    if(target.warp&&!postStoryDestinationAllowed(store.getState(),target.warp.to,IS_DEMO)){this.frozen=true;EventBus.emit(EVENTS.OPENING_INTERACT,{...target,map:this.map.id,gateMessage:'The genuine eight pages, Scholar and played ending are required for this visit.'});return false;}
    if (!IS_DEMO) {
      const opening = this.openingSave;
      const emit = (extra) => { this.frozen = true; EventBus.emit(EVENTS.OPENING_INTERACT, { ...target, map: this.map.id, ...extra }); };
      if (this.map.id === 'bedroom' && !opening.profile) { emit({ profileQuestion: true, deferredWarp: true }); return; }
      if(!coastalPlayerIntegrationGate(store.getState(),target,IS_DEMO)){emit({gateMessage:target.gateMessage||'Complete the genuine earlier Coastal account and word trial first.'});return;}
      if(target.requiresCoastalArrivalStory&&!coastalBoatyardAvailable(store.getState())){emit({gateMessage:target.gateMessage});return;}
      if(target.requiresMasterPages?.some(id=>!store.getState().oasisJourney.campaign?.pages.includes(id))){emit({gateMessage:target.pageGateMessage});return;}
      if(target.requiresMasterPage&&!store.getState().oasisJourney.campaign?.pages.includes(target.requiresMasterPage)){emit({gateMessage:target.pageGateMessage||'Collect the Oasis page from Nabil’s folio before taking this Library road.'});return;}
      if (target.requires?.some((fact) => !opening.facts[fact])) { emit({gateMessage:target.gateMessage||'The Souk opens after the Groves and Spring trials. You can finish them in either order. Meet Omar at the date farm and Khadija beside the Spring.'}); return; }
      if (target.gate && !opening.facts[target.gate === 'gotErrand' ? 'errand' : target.gate]) { emit({ gateMessage: target.gate === 'roadOpen' ? 'Meet Tariq at the northern road and finish the village word trial.' : target.gate === 'delivered' ? target.gateLabel ? 'Bring the first loaf home to Mum before visiting the neighbours.' : 'Bring the first loaf home to Mum before visiting the workyard.' : 'Go and see Mum before leaving for the bakery.' }); return; }
      const word = nextOpeningLetter(opening, 'bab') ? 'bab' : target.warp.to === 'downstairs' && nextOpeningLetter(opening, 'bayt') ? 'bayt' : null;
      const step = word && nextOpeningLetter(opening, word);
      if (step && !target.kind.startsWith('stairs')) { emit({ word, deferredWarp: true, letterIndex: LETTERS.indexOf(step) }); return; }
      this.enter(target.warp.to, { x: target.warp.x, y: target.warp.y, dir: target.warp.dir }); return;
    }
    const demo = store.getState().demo;
    const introduced = Object.fromEntries(LETTERS.filter((step) => demo.completedChecks[`opening:letter:${step.letter}`] || demo.completedChecks[`road:letter:${step.letter}`] || demo.completedChecks[`groves:letter:${step.letter}`] || demo.completedChecks[`spring:letter:${step.letter}`] || demo.completedChecks[`souk:letter:${step.letter}`]).map((step) => [step.letter, true]));
    const word = letterFor('bab', introduced) ? 'bab' : target.warp.to === 'downstairs' && letterFor('bayt', introduced) ? 'bayt' : null;
    const step = demo.profile === 'beginner' && word ? letterFor(word, introduced) : null;
    if (step && !target.kind.startsWith('stairs')) {
      this.frozen = true;
      EventBus.emit(EVENTS.OPENING_INTERACT, { ...target, map: this.map.id, word, deferredWarp: true, demoLetter: LETTERS.indexOf(step) });
    } else this.enter(target.warp.to, { x: target.warp.x, y: target.warp.y, dir: target.warp.dir });
  }
  tap(x, y) {
    if (this.frozen || this.worldEntryPending || this.worldStreamingBusy || this.placeTransition?.blocksInput || !this.walker || this.walker.motion) return;
    const target = this.targetAt(x, y);
    const position = this.walker.position;
    const avoidOtherDoors = (tx,ty) => this.map.interactions.some((item) => item.warp && !item.locked && item.id !== target?.id && item.x === tx && item.y === ty);
    const occupied=Boolean((MOUNTAIN_SHELTER_IDS[this.map.id]||MOUNTAIN_WEATHER_IDS[this.map.id]||MOUNTAIN_HEARTH_IDS[this.map.id]||MOUNTAIN_ARRIVAL_IDS[this.map.id]||MOUNTAIN_HEALER_IDS[this.map.id])&&this.walker.blocked(x,y));
    if (!openingBlocked(this.map, x, y)&&!occupied) {
      this.nextInteraction = target && (target.warp || target.word || target.teach || target.sign || target.work || target.activity) ? target : null;
      if (!this.walker.walkTo({ x, y }, this.map.width, this.map.height, avoidOtherDoors)) this.nextInteraction = null;
      if (!this.walker.path.length && this.nextInteraction) { const item = this.nextInteraction; this.nextInteraction = null; this.interact(item); }
      return;
    }
    if (!target) return;
    const candidates = [];
    for (let tx = target.bounds.x; tx < target.bounds.x + target.bounds.width; tx++) for (let ty = target.bounds.y; ty < target.bounds.y + target.bounds.height; ty++) {
      for (const [dx, dy] of Object.values(GRID_DIRECTIONS)) if (!openingBlocked(this.map, tx + dx, ty + dy)) candidates.push({ x: tx + dx, y: ty + dy });
    }
    candidates.sort((a, b) => Math.abs(a.x - position.x) + Math.abs(a.y - position.y) - Math.abs(b.x - position.x) - Math.abs(b.y - position.y));
    for (const candidate of candidates) if (this.walker.walkTo(candidate, this.map.width, this.map.height, avoidOtherDoors)) {
      this.nextInteraction = target;
      if (!this.walker.path.length) { this.nextInteraction = null; this.interact(target); }
      return;
    }
  }
  talk() {
    if (this.frozen || this.worldEntryPending || this.worldStreamingBusy || this.placeTransition?.blocksInput || !this.walker || this.walker.motion) return;
    const { x, y, dir } = this.walker.position, [dx, dy] = GRID_DIRECTIONS[dir];
    const target = this.targetAt(x + dx, y + dy);
    if (target) this.interact(target);
  }
  update(_time, delta) {
    const controller=this.controllerAccess?.sample()||{direction:null,talkPressed:false};
    if(this.worldStreamingBusy||this.worldEntryPending||this.worldStreamingDisposed||this.placeTransition?.blocksInput||document.hidden)return;
    if (!this.walker || this.loadFailed || this.postStoryLoading) return;
    this.storyConnectionParty?.tick(delta);
    for (const item of this.map.sprites.filter((p) => p.animated)) this.objectArts.get(item.id)?.setFrame(store.getState().settings.reducedMotion || this.motionQuery.matches ? 0 : this.presentationDisplay({frame:Math.floor(_time / (item.frameMs || 240)) % item.frames}).frame);
    if (this.frozen) { this.refreshLife(); this.drawMountainPassPeople(); this.drawMountainShelterPeople(); this.drawMountainWeatherPeople(); this.drawMountainHearthPeople(); this.drawMountainHealerPeople(); this.drawMountainArrivalPeople(); this.drawDepartureWork(); this.drawStarsPeople(); this.drawStoriesPeople(); this.drawWeaversWork(); this.drawHerdsWork(); this.drawPlayer(); return; }
    if (!document.hidden) this.timeSystem.update(_time, Math.min(delta, 50));
    const state=store.getState();
    if(state.oasisJourney.makers&&makerWorkDue(state.oasisJourney.makers,state.time.totalGameMinutes))store.dispatch(makerCommand({type:'tick'}));
    this.animalWorkers.tick(delta);
    if(!document.hidden)this.workshopWorkers.tick(delta);
    if(!document.hidden)this.harvestWorkers?.tick(delta);
    if(!document.hidden)this.campWorkers?.tick(delta);
    if(!document.hidden)this.herdsWorkers?.tick(delta);
    if(!document.hidden)this.weaversWorkers?.tick(delta);
    if(!document.hidden)this.storiesWorkers?.tick(delta);
    if(!document.hidden)this.starsGuide?.tick(delta);
    if(!document.hidden)this.passGuide?.tick(delta);
    if(!document.hidden)this.shelterWorkers?.tick(delta);
    if(!document.hidden)this.weatherWorkers?.tick(delta);
    if(!document.hidden)this.hearthWorkers?.tick(delta);
    if(!document.hidden)this.healerWorkers?.tick(delta);
    if(!document.hidden)this.arrivalTraveller?.tick(delta);
    if(!document.hidden)this.departureCompanion?.tick(delta);
    this.refreshLife();
    if(this.worldEntryPending||this.worldStreamingBusy||this.worldStreamingDisposed)return;
    let direction = null;
    if (this.keys.UP.isDown || this.keys.W.isDown) direction = 'up';
    else if (this.keys.DOWN.isDown || this.keys.S.isDown) direction = 'down';
    else if (this.keys.LEFT.isDown || this.keys.A.isDown) direction = 'left';
    else if (this.keys.RIGHT.isDown || this.keys.D.isDown) direction = 'right';
    if (!direction) direction=controller.direction;
    const running = store.getState().oasisJourney.road.introduced && !this.map.interior && (this.runToggle || this.keys.SHIFT.isDown);
    const walker=this.walker;
    walker.tick(delta,direction,running,()=>this.walker===walker&&!this.frozen&&!this.worldEntryPending&&!this.worldStreamingBusy&&!this.worldStreamingDisposed);
    this.drawPlayer();
    if(this.worldEntryPending||this.worldStreamingBusy||this.worldStreamingDisposed)return;
    if (this.workers) {
      this.workers.tick(delta, oasisWorkerGoals(store.getState().oasisLife.town, this.map.workplaces));
      for (const [id, walker] of this.workers.walkers) {
        const person = this.map.people.find((item) => item.id === id), display = this.presentationDisplay(walker.display);
        this.peopleArts.get(id)?.setPosition(Math.round(display.x * 16), Math.round(display.y * 16) - 8).setDepth(Math.round(display.y * 16) + 16).setFrame(OPENING_PLACEMENTS.peopleRows.indexOf(person.look) * 16 + directionRows[walker.position.dir] * 4 + display.frame);
      }
    }
    for(const person of this.map.people){
      const d=this.presentationDisplay(this.animalWorkers.display(person.id,this.map.id));if(!d)continue;
      const x=Math.round(d.x*16),y=Math.round(d.y*16)-8,depth=y+24;
      this.peopleArts.get(person.id)?.setPosition(x,y).setDepth(depth).setFrame(OPENING_PLACEMENTS.peopleRows.indexOf(person.look)*16+directionRows[d.dir]*4+d.frame);
      for(const cargo of this.map.sprites.filter(p=>p.carrierId===person.id)){
        const grips=cargo.asset==='animal-care-held-water'?OPENING_PLACEMENTS.animalCareGrips:OPENING_PLACEMENTS.animalCareKitGrips,grip=grips[d.dir][d.frame];
        this.objectArts.get(cargo.id)?.setPosition(x+grip.x,y+grip.y).setDepth(depth+(grip.layer==='front'?1:-1));
      }
    }
    for(const person of this.map.people){
      const d=this.presentationDisplay(this.workshopWorkers.display(person.id,this.map.id));if(!d)continue;
      const x=Math.round(d.x*16),y=Math.round(d.y*16)-8;
      this.peopleArts.get(person.id)?.setPosition(x,y).setDepth(y+24).setFrame(OPENING_PLACEMENTS.peopleRows.indexOf(person.look)*16+directionRows[d.dir]*4+d.frame);
    }
    for(const person of this.map.people){
      const d=this.presentationDisplay(this.harvestWorkers?.display(person.id,this.map.id));if(!d)continue;
      const x=Math.round(d.x*16),y=Math.round(d.y*16)-8,depth=y+24;
      this.peopleArts.get(person.id)?.setPosition(x,y).setDepth(depth).setFrame(OPENING_PLACEMENTS.peopleRows.indexOf(person.look)*16+directionRows[d.dir]*4+d.frame);
      for(const cargo of this.map.sprites.filter(p=>p.carrierId===person.id)){
        const grip=OPENING_PLACEMENTS.harvestWorkerGrips[d.dir][d.frame];
        this.objectArts.get(cargo.id)?.setPosition(x+grip.x,y+grip.y).setDepth(depth+(grip.layer==='front'?1:-1));
      }
    }
    this.drawCampPeople();
    this.drawMountainPassPeople(); this.drawMountainShelterPeople(); this.drawMountainWeatherPeople(); this.drawMountainHearthPeople(); this.drawMountainHealerPeople(); this.drawMountainArrivalPeople(); this.drawDepartureWork(); this.drawStarsPeople(); this.drawStoriesPeople(); this.drawWeaversWork();
    this.drawHerdsWork();
    for (const sprite of this.map.sprites) if (sprite.animate) this.objectArts.get(sprite.id)?.setFrame(this.presentationDisplay({frame:Math.floor(_time / 100) % sprite.frames}).frame);
    if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE) || controller.talkPressed) this.talk();
    if (!IS_DEMO && !this.frozen && !this.walker.motion && !this.walker.path.length && Date.now() >= (this.nextReviewAt || 0)) {
      const id = openingDueWords(this.openingSave)[0];
      if (id) { this.nextReviewAt = Date.now() + 15000; this.interact({ id: `review:${id}`, word: id, review: true, map: this.map.id }); }
    }
  }
  get openingSave() { return IS_DEMO ? store.getState().demo.opening || DEMO_OPENING_DEFAULT : store.getState().opening || freshOpeningLearning(); }
  savePosition(map, position) { store.dispatch((IS_DEMO ? setDemoOpeningPosition : setOpeningPosition)({ map, position })); }
  shutdown() {
    this.storyConnectionParty?.destroy();
    if(this.campaignStreamingShutdown)return;this.campaignStreamingShutdown=true;
    this.controllerAccess?.destroy();this.controllerAccess=null;
    this.placeTransition?.destroy();
    if(!this.worldStreamingDisposed){this.worldStreamingDisposed=true;this.worldStreaming?.destroy().catch(error=>{this.campaignStreamingDisposalError=error;});}
    professionDepthCompletePreviewDestroy(this);
    this.focusJourneysBinding?.destroy();this.focusJourneysBinding=null;
    this.postStoryBinding?.destroy();this.postStoryBinding=null;
    EventBus.off(EVENTS.OPENING_COMMAND, this.commandHandler);
    this.scale.off('resize', this.resizeHandler);
    this.timeSystem?.destroy();
  }
}
