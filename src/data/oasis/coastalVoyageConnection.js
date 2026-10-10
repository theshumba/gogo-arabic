// Append-only guarded candidate. It never mutates frozen Deliveries source or shared placements.
import {nativeExit,nativeDoor,nativeSpaceBlocked} from './nativePlaceTools.js';
import {COASTAL_DELIVERIES_SPACES} from './coastalDeliveriesPlaces.js';
import {COASTAL_VOYAGE_SPACES,COASTAL_VOYAGE_IDS,COASTAL_VOYAGE_CAST} from './coastalVoyagePlaces.js';
import {COASTAL_VOYAGE_ART} from './coastalVoyageArt.js';
import {COASTAL_VOYAGE_WORD_ART} from './coastalVoyageTeaching.js';
import {projectCoastalVoyageSpace} from './coastalVoyageProjection.js';
import {freshCoastalVoyageWork} from './coastalVoyageWork.js';
export const COASTAL_VOYAGE_DELIVERIES_PASSAGE='coastalDeliveries-coastalVoyage-passage';
export const COASTAL_VOYAGE_ENTRY={map:'coastalVoyageQuay',position:{x:6,y:28,dir:'right'}};
export const COASTAL_VOYAGE_DELIVERIES_RETURN={map:'coastalDeliveriesLane',position:{x:76,y:28,dir:'left'}};
export function coastalVoyageConnectedSourceSpaces(work=freshCoastalVoyageWork()){
 const prior=COASTAL_DELIVERIES_SPACES.coastalDeliveriesLane,maps=Object.fromEntries(Object.keys(COASTAL_VOYAGE_SPACES).map(id=>[id,projectCoastalVoyageSpace(id,work)])),stop=maps.coastalVoyageQuay;
 if(!prior||prior.objects.some(o=>o.id===COASTAL_VOYAGE_DELIVERIES_PASSAGE))throw Error('Unexpected frozen Deliveries connection');
 const unresolved=stop.objects.find(o=>o.id==='coastalVoyage-deliveries-return');if(!unresolved?.requiresIntegration)throw Error('Expected unresolved Voyage predecessor return');
 const passage={...nativeDoor(COASTAL_VOYAGE_DELIVERIES_PASSAGE,79,28,'coastalVoyageQuay',6,28),requires:['coastalDeliveriesPassed'],requiresCoastalDeliveriesStory:true,requiresCoastalDeliveriesTrialHistory:true,gateLabel:'The observed departure route',gateMessage:'Finish the genuine Deliveries account and its perfect word trial before recording the actual two-stop land route.'};passage.warp.dir='right';
 const back=nativeExit(unresolved.id,unresolved.x,unresolved.y,'coastalDeliveriesLane',76,28,'left');
 for(const[map,p]of [[prior,{x:79,y:28}],[prior,{x:76,y:28}],[stop,{x:6,y:28}],[stop,back]])if(nativeSpaceBlocked(map,p.x,p.y)||map.people.some(x=>x.x===p.x&&x.y===p.y))throw Error('Voyage connection requires clear unoccupied native foot tiles');
 return {...maps,coastalDeliveriesLane:{...prior,objects:[...prior.objects,passage]},coastalVoyageQuay:{...stop,objects:stop.objects.map(o=>o===unresolved?back:o)}};
}
export function coastalVoyagePlacementCandidate(compile,base,work=freshCoastalVoyageWork()){
 if(typeof compile!=='function'||!base?.maps?.coastalDeliveriesLane)throw Error('Register the actual completed Deliveries connection before Voyage placement');const built=compile({spaces:coastalVoyageConnectedSourceSpaces(work),ids:COASTAL_VOYAGE_IDS,assets:{...COASTAL_VOYAGE_ART,...COASTAL_VOYAGE_WORD_ART},cast:COASTAL_VOYAGE_CAST});
 for(const[id,map]of Object.entries(base.maps))if(id!=='coastalDeliveriesLane'&&JSON.stringify(built.maps[id])!==JSON.stringify(map))throw Error('Changed earlier compiled place '+id);if(!built.maps.coastalDeliveriesLane?.interactions.some(o=>o.id===COASTAL_VOYAGE_DELIVERIES_PASSAGE))throw Error('Append only the guarded Voyage passage');return built;
}
