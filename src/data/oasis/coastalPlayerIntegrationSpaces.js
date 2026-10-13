import{palaceEndingRegistrationSpaces}from'./PalaceEndingRegistrationBridge.js';
import{palaceScholarRegistrationSpaces}from'./PalaceScholarRegistrationBridge.js';
import{palaceAudienceRegistrationSpaces}from'./PalaceAudienceRegistrationBridge.js';
import{palaceCouncilRegistrationSpaces}from'./PalaceCouncilRegistrationBridge.js';
import{palaceGardensRegistrationSpaces}from'./PalaceGardensRegistrationBridge.js';
import{palaceGalleryRegistrationSpaces}from'./PalaceGalleryRegistrationBridge.js';
import{palaceChanceryRegistrationSpaces}from'./PalaceChanceryRegistrationBridge.js';
import{palaceRegistrationSpaces}from'./PalaceArrivalRegistrationBridge.js';
// Private append-only connected source composition, with explicit frozen-source activity adapters.
import{coastalBoatyardConnectedPlayerSpaces}from'./coastalBoatyardPlayerActivities.js';import{COASTAL_BOATYARD_SPACES}from'./coastalBoatyardPlaces.js';
import{coastalTravelConnectedSourceSpaces}from'./coastalTravelConnection.js';import{COASTAL_TRAVEL_SPACES}from'./coastalTravelPlaces.js';
import{coastalIsletsConnectedSourceSpaces}from'./coastalIsletsConnection.js';import{COASTAL_ISLETS_SPACES}from'./coastalIsletsPlaces.js';
import{coastalDeliveriesConnectedSourceSpaces}from'./coastalDeliveriesConnection.js';import{COASTAL_DELIVERIES_SPACES}from'./coastalDeliveriesPlaces.js';
import{coastalVoyageConnectedSourceSpaces}from'./coastalVoyageConnection.js';import{COASTAL_VOYAGE_SPACES}from'./coastalVoyagePlaces.js';import{coastalScholarConnectionCandidate}from'./coastalScholarConnection.js';import{projectCoastalScholarSpace}from'./coastalScholarProjection.js';
import{coastalPlayerIntegrationDistrict}from'./coastalPlayerIntegrationRegistry.js';
const stages=[['coastalTravel',coastalTravelConnectedSourceSpaces,'coastalBoatyardLaunch',COASTAL_BOATYARD_SPACES],['coastalIslets',coastalIsletsConnectedSourceSpaces,'coastalTravelHome',COASTAL_TRAVEL_SPACES],['coastalDeliveries',coastalDeliveriesConnectedSourceSpaces,'coastalIsletsPath',COASTAL_ISLETS_SPACES],['coastalVoyage',coastalVoyageConnectedSourceSpaces,'coastalDeliveriesLane',COASTAL_DELIVERIES_SPACES]];
export function coastalPlayerIntegrationSpaces(journey={},options={}){
 let spaces=coastalBoatyardConnectedPlayerSpaces(journey.coastalBoatyard?.work);
 for(const[id,connect,priorMap,original]of stages.filter(([id])=>!options.registered||options.registered.includes(id))){const candidate=connect(journey[id]?.work),prior=spaces[priorMap],raw=original[priorMap];if(!prior||!raw)throw Error('Missing actual preceding Coastal source map '+priorMap);const additions=candidate[priorMap].objects.filter(o=>!raw.objects.some(p=>p.id===o.id));if(additions.length!==1||prior.objects.some(o=>o.id===additions[0].id))throw Error('Expected one unregistered guarded forward passage '+id);spaces={...spaces,...Object.fromEntries(Object.entries(candidate).filter(([key])=>key!==priorMap)),[priorMap]:{...prior,objects:[...prior.objects,...additions]}};}
 if(!options.registered||options.registered.includes('coastalScholar')){const connected=coastalScholarConnectionCandidate(spaces);spaces={...connected,coastalScholarRoom:projectCoastalScholarSpace('coastalScholarRoom',journey.coastalScholar,options)};}
 if(options.registered?.includes("palaceArrival")||!options.registered)spaces=palaceRegistrationSpaces(spaces,journey);
 if(options.registered?.includes("palaceChancery")||!options.registered)spaces=palaceChanceryRegistrationSpaces(spaces,journey);
 if(options.registered?.includes("palaceGallery")||!options.registered)spaces=palaceGalleryRegistrationSpaces(spaces,journey);
 if(options.registered?.includes("palaceGardens")||!options.registered)spaces=palaceGardensRegistrationSpaces(spaces,journey);
 if(options.registered?.includes("palaceCouncil")||!options.registered)spaces=palaceCouncilRegistrationSpaces(spaces,journey);
 if(options.registered?.includes("palaceAudience")||!options.registered)spaces=palaceAudienceRegistrationSpaces(spaces,journey);
 if(options.registered?.includes("palaceScholar")||!options.registered)spaces=palaceScholarRegistrationSpaces(spaces,journey);
 if(options.includeEnding||!options.registered)spaces=palaceEndingRegistrationSpaces(spaces,journey,Boolean(options.demo));
 return Object.fromEntries(Object.entries(spaces).map(([map,space])=>[map,coastalPlayerIntegrationActivitySpace(map,space)]));
}
export function coastalPlayerIntegrationActivitySpace(map,space){const district=coastalPlayerIntegrationDistrict(Object.keys(space.people||{}).length&&space.people[0]?.id?.startsWith('coastalScholar')?'coastalScholar':Object.keys(COASTAL_TRAVEL_SPACES).includes(map)?'coastalTravel':Object.keys(COASTAL_ISLETS_SPACES).includes(map)?'coastalIslets':Object.keys(COASTAL_DELIVERIES_SPACES).includes(map)?'coastalDeliveries':Object.keys(COASTAL_VOYAGE_SPACES).includes(map)?'coastalVoyage':null);if(!district)return space;return {...space,objects:space.objects.map(o=>{if(o.kind!=='table')return o;const supported=space.objects.filter(p=>p.on===o.id&&p.activity?.startsWith(district.prefix));if(!supported.length)return o;if(supported.length!==1)throw Error('Ambiguous native Coastal supported moment '+o.id);const card=supported[0];if(o.activity&&o.activity!==card.activity)throw Error('Unexpected native Coastal support activity '+o.id);return {...o,activity:card.activity,coastalPlayerIntegrationMomentId:card.id};})};}
export function coastalPlayerIntegrationMomentTarget(moment,space){const support=space?.objects.find(o=>o.id===moment?.id),id=support?.coastalPlayerIntegrationMomentId;if(!id)return moment;const card=space.objects.find(o=>o.id===id&&o.on===support.id);return card?{...moment,...card,map:moment.map}:null;}
