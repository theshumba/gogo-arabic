// Two-way candidate only, never register or mutate the finished Boatyard source.
import {nativeExit,nativeDoor,nativeSpaceBlocked} from './nativePlaceTools.js';
import {COASTAL_BOATYARD_SPACES} from './coastalBoatyardPlaces.js';
import {COASTAL_TRAVEL_SPACES,COASTAL_TRAVEL_IDS,COASTAL_TRAVEL_CAST} from './coastalTravelPlaces.js';
import {COASTAL_TRAVEL_ART} from './coastalTravelArt.js';
import {COASTAL_TRAVEL_WORD_ART} from './coastalTravelTeaching.js';
import {projectCoastalTravelSpace} from './coastalTravelProjection.js';
import {freshCoastalTravelWork} from './coastalTravelWork.js';
export const COASTAL_TRAVEL_BOATYARD_PASSAGE='coastalBoatyard-coastalTravel-passage';
export const COASTAL_TRAVEL_ENTRY={map:'coastalTravelCourt',position:{x:6,y:28,dir:'right'}};
export const COASTAL_TRAVEL_BOATYARD_RETURN={map:'coastalBoatyardLaunch',position:{x:51,y:31,dir:'left'}};
export function coastalTravelConnectedSourceSpaces(work=freshCoastalTravelWork()){
 const prior=COASTAL_BOATYARD_SPACES.coastalBoatyardLaunch,maps=Object.fromEntries(Object.keys(COASTAL_TRAVEL_SPACES).map(id=>[id,projectCoastalTravelSpace(id,work)])),court=maps.coastalTravelCourt;
 if(!prior||prior.objects.some(o=>o.id===COASTAL_TRAVEL_BOATYARD_PASSAGE))throw Error('Unexpected current Boatyard source connection');
 const unresolved=court.objects.find(o=>o.id==='coastalTravel-boatyard-return');if(!unresolved?.requiresIntegration)throw Error('Expected unresolved Travel predecessor return');
 const passage={...nativeDoor(COASTAL_TRAVEL_BOATYARD_PASSAGE,54,31,'coastalTravelCourt',6,28),requires:['coastalBoatyardPassed'],requiresCoastalBoatyardStory:true,requiresCoastalBoatyardTrialHistory:true,gateLabel:'The travel office district',gateMessage:'Finish the genuine boatyard work account and its word trial before checking the travel itinerary.'};passage.warp.dir='right';
 const back=nativeExit(unresolved.id,unresolved.x,unresolved.y,'coastalBoatyardLaunch',51,31,'left');
 for(const[map,p]of [[prior,{x:54,y:31}],[prior,{x:51,y:31}],[court,{x:6,y:28}],[court,back]])if(nativeSpaceBlocked(map,p.x,p.y)||map.people.some(x=>x.x===p.x&&x.y===p.y))throw Error('Travel connection requires a clear unoccupied foot tile');
 return {...maps,coastalBoatyardLaunch:{...prior,objects:[...prior.objects,passage]},coastalTravelCourt:{...court,objects:court.objects.map(o=>o===unresolved?back:o)}};
}
export function coastalTravelPlacementCandidate(compile,base,work=freshCoastalTravelWork()){
 if(typeof compile!=='function'||!base?.maps?.coastalBoatyardLaunch)throw Error('Register the actual completed Boatyard connection before Travel placement');const built=compile({spaces:coastalTravelConnectedSourceSpaces(work),ids:COASTAL_TRAVEL_IDS,assets:{...COASTAL_TRAVEL_ART,...COASTAL_TRAVEL_WORD_ART},cast:COASTAL_TRAVEL_CAST});
 for(const[id,map]of Object.entries(base.maps))if(id!=='coastalBoatyardLaunch'&&JSON.stringify(built.maps[id])!==JSON.stringify(map))throw Error('Changed earlier compiled place '+id);if(!built.maps.coastalBoatyardLaunch?.interactions.some(o=>o.id===COASTAL_TRAVEL_BOATYARD_PASSAGE))throw Error('Append only the guarded Travel passage to the actual Boatyard launch place');return built;
}
