// Append-only guarded candidate. It never mutates frozen Travel source or shared placements.
import {nativeExit,nativeDoor,nativeSpaceBlocked} from './nativePlaceTools.js';
import {COASTAL_TRAVEL_SPACES} from './coastalTravelPlaces.js';
import {COASTAL_ISLETS_SPACES,COASTAL_ISLETS_IDS,COASTAL_ISLETS_CAST} from './coastalIsletsPlaces.js';
import {COASTAL_ISLETS_ART} from './coastalIsletsArt.js';
import {COASTAL_ISLETS_WORD_ART} from './coastalIsletsTeaching.js';
import {projectCoastalIsletsSpace} from './coastalIsletsProjection.js';
import {freshCoastalIsletsWork} from './coastalIsletsWork.js';
export const COASTAL_ISLETS_TRAVEL_PASSAGE='coastalTravel-coastalIslets-passage';
export const COASTAL_ISLETS_ENTRY={map:'coastalIsletsFerryStop',position:{x:6,y:28,dir:'right'}};
export const COASTAL_ISLETS_TRAVEL_RETURN={map:'coastalTravelHome',position:{x:56,y:28,dir:'left'}};
export function coastalIsletsConnectedSourceSpaces(work=freshCoastalIsletsWork()){
 const prior=COASTAL_TRAVEL_SPACES.coastalTravelHome,maps=Object.fromEntries(Object.keys(COASTAL_ISLETS_SPACES).map(id=>[id,projectCoastalIsletsSpace(id,work)])),stop=maps.coastalIsletsFerryStop;
 if(!prior||prior.objects.some(o=>o.id===COASTAL_ISLETS_TRAVEL_PASSAGE))throw Error('Unexpected frozen Travel connection');
 const unresolved=stop.objects.find(o=>o.id==='coastalIslets-travel-return');if(!unresolved?.requiresIntegration)throw Error('Expected unresolved Islets predecessor return');
 const passage={...nativeDoor(COASTAL_ISLETS_TRAVEL_PASSAGE,59,28,'coastalIsletsFerryStop',6,28),requires:['coastalTravelPassed'],requiresCoastalTravelStory:true,requiresCoastalTravelTrialHistory:true,gateLabel:'The islets landmark route',gateMessage:'Finish the genuine Travel account and its perfect word trial before following the landmark directions.'};passage.warp.dir='right';
 const back=nativeExit(unresolved.id,unresolved.x,unresolved.y,'coastalTravelHome',56,28,'left');
 for(const[map,p]of [[prior,{x:59,y:28}],[prior,{x:56,y:28}],[stop,{x:6,y:28}],[stop,back]])if(nativeSpaceBlocked(map,p.x,p.y)||map.people.some(x=>x.x===p.x&&x.y===p.y))throw Error('Islets connection requires clear unoccupied native foot tiles');
 return {...maps,coastalTravelHome:{...prior,objects:[...prior.objects,passage]},coastalIsletsFerryStop:{...stop,objects:stop.objects.map(o=>o===unresolved?back:o)}};
}
export function coastalIsletsPlacementCandidate(compile,base,work=freshCoastalIsletsWork()){
 if(typeof compile!=='function'||!base?.maps?.coastalTravelHome)throw Error('Register the actual completed Travel connection before Islets placement');const built=compile({spaces:coastalIsletsConnectedSourceSpaces(work),ids:COASTAL_ISLETS_IDS,assets:{...COASTAL_ISLETS_ART,...COASTAL_ISLETS_WORD_ART},cast:COASTAL_ISLETS_CAST});
 for(const[id,map]of Object.entries(base.maps))if(id!=='coastalTravelHome'&&JSON.stringify(built.maps[id])!==JSON.stringify(map))throw Error('Changed earlier compiled place '+id);if(!built.maps.coastalTravelHome?.interactions.some(o=>o.id===COASTAL_ISLETS_TRAVEL_PASSAGE))throw Error('Append only the guarded Islets passage');return built;
}
