// Append-only guarded candidate. It never mutates frozen Islets source or shared placements.
import {nativeExit,nativeDoor,nativeSpaceBlocked} from './nativePlaceTools.js';
import {COASTAL_ISLETS_SPACES} from './coastalIsletsPlaces.js';
import {COASTAL_DELIVERIES_SPACES,COASTAL_DELIVERIES_IDS,COASTAL_DELIVERIES_CAST} from './coastalDeliveriesPlaces.js';
import {COASTAL_DELIVERIES_ART} from './coastalDeliveriesArt.js';
import {COASTAL_DELIVERIES_WORD_ART} from './coastalDeliveriesTeaching.js';
import {projectCoastalDeliveriesSpace} from './coastalDeliveriesProjection.js';
import {freshCoastalDeliveriesWork} from './coastalDeliveriesWork.js';
export const COASTAL_DELIVERIES_ISLETS_PASSAGE='coastalIslets-coastalDeliveries-passage';
export const COASTAL_DELIVERIES_ENTRY={map:'coastalDeliveriesQuay',position:{x:6,y:28,dir:'right'}};
export const COASTAL_DELIVERIES_ISLETS_RETURN={map:'coastalIsletsPath',position:{x:72,y:28,dir:'left'}};
export function coastalDeliveriesConnectedSourceSpaces(work=freshCoastalDeliveriesWork()){
 const prior=COASTAL_ISLETS_SPACES.coastalIsletsPath,maps=Object.fromEntries(Object.keys(COASTAL_DELIVERIES_SPACES).map(id=>[id,projectCoastalDeliveriesSpace(id,work)])),stop=maps.coastalDeliveriesQuay;
 if(!prior||prior.objects.some(o=>o.id===COASTAL_DELIVERIES_ISLETS_PASSAGE))throw Error('Unexpected frozen Islets connection');
 const unresolved=stop.objects.find(o=>o.id==='coastalDeliveries-islets-return');if(!unresolved?.requiresIntegration)throw Error('Expected unresolved Deliveries predecessor return');
 const passage={...nativeDoor(COASTAL_DELIVERIES_ISLETS_PASSAGE,75,28,'coastalDeliveriesQuay',6,28),requires:['coastalIsletsPassed'],requiresCoastalIsletsStory:true,requiresCoastalIsletsTrialHistory:true,gateLabel:'The delivery packet relay',gateMessage:'Finish the genuine Islets account and its perfect word trial before carrying the delivery packet.'};passage.warp.dir='right';
 const back=nativeExit(unresolved.id,unresolved.x,unresolved.y,'coastalIsletsPath',72,28,'left');
 for(const[map,p]of [[prior,{x:75,y:28}],[prior,{x:72,y:28}],[stop,{x:6,y:28}],[stop,back]])if(nativeSpaceBlocked(map,p.x,p.y)||map.people.some(x=>x.x===p.x&&x.y===p.y))throw Error('Deliveries connection requires clear unoccupied native foot tiles');
 return {...maps,coastalIsletsPath:{...prior,objects:[...prior.objects,passage]},coastalDeliveriesQuay:{...stop,objects:stop.objects.map(o=>o===unresolved?back:o)}};
}
export function coastalDeliveriesPlacementCandidate(compile,base,work=freshCoastalDeliveriesWork()){
 if(typeof compile!=='function'||!base?.maps?.coastalIsletsPath)throw Error('Register the actual completed Islets connection before Deliveries placement');const built=compile({spaces:coastalDeliveriesConnectedSourceSpaces(work),ids:COASTAL_DELIVERIES_IDS,assets:{...COASTAL_DELIVERIES_ART,...COASTAL_DELIVERIES_WORD_ART},cast:COASTAL_DELIVERIES_CAST});
 for(const[id,map]of Object.entries(base.maps))if(id!=='coastalIsletsPath'&&JSON.stringify(built.maps[id])!==JSON.stringify(map))throw Error('Changed earlier compiled place '+id);if(!built.maps.coastalIsletsPath?.interactions.some(o=>o.id===COASTAL_DELIVERIES_ISLETS_PASSAGE))throw Error('Append only the guarded Deliveries passage');return built;
}
