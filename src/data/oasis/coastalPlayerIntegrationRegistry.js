import{PALACE_ENDING_IDS,PALACE_ENDING_CAST,PALACE_ENDING_ART}from'./palaceEndingPlaces.js';
import{PALACE_SCHOLAR_REGISTRATION_DISTRICT}from'./PalaceScholarRegistrationBridge.js';
import{PALACE_AUDIENCE_REGISTRATION_DISTRICT}from'./PalaceAudienceRegistrationBridge.js';
import{PALACE_COUNCIL_REGISTRATION_DISTRICT}from'./PalaceCouncilRegistrationBridge.js';
import{PALACE_GARDENS_REGISTRATION_DISTRICT}from'./PalaceGardensRegistrationBridge.js';
import{PALACE_GALLERY_REGISTRATION_DISTRICT}from'./PalaceGalleryRegistrationBridge.js';
import{PALACE_CHANCERY_REGISTRATION_DISTRICT}from'./PalaceChanceryRegistrationBridge.js';
import{PALACE_REGISTRATION_DISTRICT}from'./PalaceArrivalRegistrationBridge.js';
// New unapplied integration interfaces, every earlier authored namespace stays frozen.
import{freshCoastalTravel,validateCoastalTravel,coastalTravelObjective,coastalTravelWorkTarget,coastalTravelReadings}from'./coastalTravel.js';
import{COASTAL_TRAVEL_TRIAL,coastalTravelReadiness,coastalTravelStoryReady}from'./coastalTravelReadiness.js';
import{coastalTravelAvailable}from'./coastalTravelCommands.js';
import{coastalTravelCommandAction,coastalTravelTrialAction}from'./coastalTravelPlayerBridge.js';
import{COASTAL_TRAVEL_IDS,COASTAL_TRAVEL_CAST}from'./coastalTravelPlaces.js';
import{COASTAL_TRAVEL_ART}from'./coastalTravelArt.js';
import{COASTAL_TRAVEL_DEMO_MOMENTS,coastalTravelDemoMoment,coastalTravelDemoPose,coastalTravelDemoResetCandidate}from'./coastalTravelDemo.js';
import{freshCoastalIslets,validateCoastalIslets,coastalIsletsObjective,coastalIsletsWorkTarget,coastalIsletsReadings}from'./coastalIslets.js';
import{COASTAL_ISLETS_TRIAL,coastalIsletsReadiness,coastalIsletsStoryReady}from'./coastalIsletsReadiness.js';
import{coastalIsletsAvailable}from'./coastalIsletsCommands.js';
import{coastalIsletsCommandAction,coastalIsletsTrialAction}from'./coastalIsletsPlayerBridge.js';
import{COASTAL_ISLETS_IDS,COASTAL_ISLETS_CAST}from'./coastalIsletsPlaces.js';
import{COASTAL_ISLETS_ART}from'./coastalIsletsArt.js';
import{COASTAL_ISLETS_DEMO_MOMENTS,coastalIsletsDemoMoment,coastalIsletsDemoPose,coastalIsletsDemoResetCandidate}from'./coastalIsletsDemo.js';
import{freshCoastalDeliveries,validateCoastalDeliveries,coastalDeliveriesObjective,coastalDeliveriesWorkTarget,coastalDeliveriesReadings}from'./coastalDeliveries.js';
import{COASTAL_DELIVERIES_TRIAL,coastalDeliveriesReadiness,coastalDeliveriesStoryReady}from'./coastalDeliveriesReadiness.js';
import{coastalDeliveriesAvailable}from'./coastalDeliveriesCommands.js';
import{coastalDeliveriesCommandAction,coastalDeliveriesTrialAction}from'./coastalDeliveriesPlayerBridge.js';
import{COASTAL_DELIVERIES_IDS,COASTAL_DELIVERIES_CAST}from'./coastalDeliveriesPlaces.js';
import{COASTAL_DELIVERIES_ART}from'./coastalDeliveriesArt.js';
import{COASTAL_DELIVERIES_DEMO_MOMENTS,coastalDeliveriesDemoMoment,coastalDeliveriesDemoPose,coastalDeliveriesDemoResetCandidate}from'./coastalDeliveriesDemo.js';
import{freshCoastalVoyage,validateCoastalVoyage,coastalVoyageObjective,coastalVoyageWorkTarget,coastalVoyageReadings}from'./coastalVoyage.js';
import{COASTAL_VOYAGE_TRIAL,coastalVoyageReadiness,coastalVoyageStoryReady}from'./coastalVoyageReadiness.js';
import{coastalVoyageAvailable}from'./coastalVoyageCommands.js';
import{coastalVoyageCommandAction,coastalVoyageTrialAction}from'./coastalVoyagePlayerBridge.js';
import{COASTAL_VOYAGE_IDS,COASTAL_VOYAGE_CAST}from'./coastalVoyagePlaces.js';
import{COASTAL_VOYAGE_ART}from'./coastalVoyageArt.js';
import{COASTAL_VOYAGE_DEMO_MOMENTS,coastalVoyageDemoMoment,coastalVoyageDemoPose,coastalVoyageDemoResetCandidate}from'./coastalVoyageDemo.js';
import{freshCoastalScholar,validateCoastalScholar,coastalScholarPrerequisites,COASTAL_SCHOLAR_RECAPS}from'./coastalScholar.js';
import{coastalScholarReadiness}from'./coastalScholarReadiness.js';
import{COASTAL_SCHOLAR_TRIAL}from'./coastalScholarCurriculum.js';
import{COASTAL_SCHOLAR_IDS,COASTAL_SCHOLAR_CAST,COASTAL_SCHOLAR_ART}from'./coastalScholarPlaces.js';
import{coastalScholarDemoPreset,coastalScholarDemoPose,coastalScholarDemoResetCandidate,COASTAL_SCHOLAR_DEMO_CHAPTERS}from'./coastalScholarDemo.js';
export const COASTAL_PLAYER_INTEGRATION_DISTRICTS=[
 {id:'coastalTravel',prefix:'coastal-travel-',fresh:freshCoastalTravel,validate:validateCoastalTravel,objective:coastalTravelObjective,workTarget:coastalTravelWorkTarget,readings:coastalTravelReadings,trial:COASTAL_TRAVEL_TRIAL,readiness:coastalTravelReadiness,storyReady:coastalTravelStoryReady,available:coastalTravelAvailable,commandAction:coastalTravelCommandAction,trialAction:coastalTravelTrialAction,ids:COASTAL_TRAVEL_IDS,cast:COASTAL_TRAVEL_CAST,art:COASTAL_TRAVEL_ART,chapters:COASTAL_TRAVEL_DEMO_MOMENTS,demoPreset:coastalTravelDemoMoment,demoPose:coastalTravelDemoPose,demoReset:coastalTravelDemoResetCandidate},
 {id:'coastalIslets',prefix:'coastal-islets-',fresh:freshCoastalIslets,validate:validateCoastalIslets,objective:coastalIsletsObjective,workTarget:coastalIsletsWorkTarget,readings:coastalIsletsReadings,trial:COASTAL_ISLETS_TRIAL,readiness:coastalIsletsReadiness,storyReady:coastalIsletsStoryReady,available:coastalIsletsAvailable,commandAction:coastalIsletsCommandAction,trialAction:coastalIsletsTrialAction,ids:COASTAL_ISLETS_IDS,cast:COASTAL_ISLETS_CAST,art:COASTAL_ISLETS_ART,chapters:COASTAL_ISLETS_DEMO_MOMENTS,demoPreset:coastalIsletsDemoMoment,demoPose:coastalIsletsDemoPose,demoReset:coastalIsletsDemoResetCandidate},
 {id:'coastalDeliveries',prefix:'coastal-deliveries-',fresh:freshCoastalDeliveries,validate:validateCoastalDeliveries,objective:coastalDeliveriesObjective,workTarget:coastalDeliveriesWorkTarget,readings:coastalDeliveriesReadings,trial:COASTAL_DELIVERIES_TRIAL,readiness:coastalDeliveriesReadiness,storyReady:coastalDeliveriesStoryReady,available:coastalDeliveriesAvailable,commandAction:coastalDeliveriesCommandAction,trialAction:coastalDeliveriesTrialAction,ids:COASTAL_DELIVERIES_IDS,cast:COASTAL_DELIVERIES_CAST,art:COASTAL_DELIVERIES_ART,chapters:COASTAL_DELIVERIES_DEMO_MOMENTS,demoPreset:coastalDeliveriesDemoMoment,demoPose:coastalDeliveriesDemoPose,demoReset:coastalDeliveriesDemoResetCandidate},
 {id:'coastalVoyage',prefix:'coastal-voyage-',fresh:freshCoastalVoyage,validate:validateCoastalVoyage,objective:coastalVoyageObjective,workTarget:coastalVoyageWorkTarget,readings:coastalVoyageReadings,trial:COASTAL_VOYAGE_TRIAL,readiness:coastalVoyageReadiness,storyReady:coastalVoyageStoryReady,available:coastalVoyageAvailable,commandAction:coastalVoyageCommandAction,trialAction:coastalVoyageTrialAction,ids:COASTAL_VOYAGE_IDS,cast:COASTAL_VOYAGE_CAST,art:COASTAL_VOYAGE_ART,chapters:COASTAL_VOYAGE_DEMO_MOMENTS,demoPreset:coastalVoyageDemoMoment,demoPose:coastalVoyageDemoPose,demoReset:coastalVoyageDemoResetCandidate},
 {id:'coastalScholar',objective:leaf=>leaf.pageVisited?'The seventh page is retained. Return to the six Coastal people and their work.':'Prepare the exact six-district word bank and meet Maryam. Her separate folio follows a perfect calm scholar challenge.',trialId:'coastalMaster',prefix:'coastal-scholar',fresh:freshCoastalScholar,validate:validateCoastalScholar,trial:COASTAL_SCHOLAR_TRIAL,readiness:coastalScholarReadiness,available:coastalScholarPrerequisites,ids:COASTAL_SCHOLAR_IDS,cast:COASTAL_SCHOLAR_CAST,art:COASTAL_SCHOLAR_ART,chapters:Object.fromEntries(COASTAL_SCHOLAR_DEMO_CHAPTERS.map(id=>[id,{title:id.replaceAll('-',' ')}])),demoPreset:coastalScholarDemoPreset,demoPose:coastalScholarDemoPose,demoReset:coastalScholarDemoResetCandidate},
 PALACE_REGISTRATION_DISTRICT,
 PALACE_CHANCERY_REGISTRATION_DISTRICT,
 PALACE_GALLERY_REGISTRATION_DISTRICT,
 PALACE_GARDENS_REGISTRATION_DISTRICT,
 PALACE_COUNCIL_REGISTRATION_DISTRICT,
 PALACE_AUDIENCE_REGISTRATION_DISTRICT,
 PALACE_SCHOLAR_REGISTRATION_DISTRICT,
];
export const coastalPlayerIntegrationDistrict=id=>COASTAL_PLAYER_INTEGRATION_DISTRICTS.find(d=>d.id===id||d.trialId===id)||null;
export const COASTAL_PLAYER_INTEGRATION_IDS=Object.assign({},...COASTAL_PLAYER_INTEGRATION_DISTRICTS.map(d=>d.ids),PALACE_ENDING_IDS);
export const COASTAL_PLAYER_INTEGRATION_CAST=[...COASTAL_PLAYER_INTEGRATION_DISTRICTS.flatMap(d=>d.cast),...PALACE_ENDING_CAST];
export const COASTAL_PLAYER_INTEGRATION_ART=Object.assign({},...COASTAL_PLAYER_INTEGRATION_DISTRICTS.map(d=>d.art),PALACE_ENDING_ART);
