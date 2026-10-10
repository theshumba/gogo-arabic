// Deliberate source connection proposal. Never mutate Arrival or register a route here.
import {nativeExit,nativeDoor,nativeSpaceBlocked} from './nativePlaceTools.js';
import {COASTAL_ARRIVAL_SPACES} from './coastalArrivalPlaces.js';
import {COASTAL_BOATYARD_SPACES} from './coastalBoatyardPlaces.js';
import {projectCoastalBoatyardSpace,coastalBoatyardCradleSupport} from './coastalBoatyardProjection.js';
import {freshCoastalBoatyardWork} from './coastalBoatyardWork.js';
import {COASTAL_BOATYARD_IDS,COASTAL_BOATYARD_CAST} from './coastalBoatyardPlaces.js';
import {COASTAL_BOATYARD_ART} from './coastalBoatyardArt.js';
import {COASTAL_BOATYARD_WORD_ART} from './coastalBoatyardTeaching.js';
export const COASTAL_BOATYARD_ARRIVAL_PASSAGE='arrival-coastalBoatyard-passage';
export const COASTAL_BOATYARD_ARRIVAL_FROM={map:'harbourlookout',position:{x:47,y:28,dir:'right'}};
export const COASTAL_BOATYARD_ARRIVAL_RETURN={map:'harbourlookout',position:{x:44,y:28,dir:'left'}};
export const COASTAL_BOATYARD_ENTRY={map:'coastalBoatyardGate',position:{x:6,y:26,dir:'right'}};
export function coastalBoatyardConnectedSourceSpaces(work=freshCoastalBoatyardWork()){
 const prior=COASTAL_ARRIVAL_SPACES.harbourlookout,maps=Object.fromEntries(Object.keys(COASTAL_BOATYARD_SPACES).map(id=>[id,projectCoastalBoatyardSpace(id,work)])),gate=maps.coastalBoatyardGate;
 if(!prior||prior.objects.some(o=>o.id===COASTAL_BOATYARD_ARRIVAL_PASSAGE))throw Error('Unexpected current Arrival connection source');
 const unresolved=gate.objects.find(o=>o.id==='coastalBoatyard-arrival-return');
 if(!unresolved?.requiresIntegration||unresolved.warp?.to!=='arrival-route-integration-pending')throw Error('Expected unresolved Boatyard return');
 const passage={...nativeDoor(COASTAL_BOATYARD_ARRIVAL_PASSAGE,47,28,'coastalBoatyardGate',6,26),requires:['coastalArrivalPassed'],requiresCoastalArrivalStory:true,gateLabel:'The working boatyard',gateMessage:'Complete the actual Arrival work account and pass its word trial before visiting the working boatyard.'};
 passage.warp.dir='right';
 const back=nativeExit(unresolved.id,unresolved.x,unresolved.y,'harbourlookout',44,28,'left');
 for(const[map,p]of [[prior,{x:47,y:28}],[prior,{x:44,y:28}],[gate,{x:6,y:26}],[gate,back]])if(nativeSpaceBlocked(map,p.x,p.y)||map.people.some(x=>x.x===p.x&&x.y===p.y))throw Error('Boatyard connection requires a clear unoccupied foot tile');
 return {...maps,harbourlookout:{...prior,objects:[...prior.objects,passage]},coastalBoatyardGate:{...gate,objects:gate.objects.map(o=>o===unresolved?back:o)}};
}
export function coastalBoatyardPlacementCandidate(compile,base,work=freshCoastalBoatyardWork()){
 if(typeof compile!=='function'||!base?.maps?.harbourlookout)throw Error('Register the actual Arrival base before proposing Boatyard placement');
 const spaces=coastalBoatyardConnectedSourceSpaces(work),built=compile({spaces,ids:COASTAL_BOATYARD_IDS,assets:{...COASTAL_BOATYARD_ART,...COASTAL_BOATYARD_WORD_ART},cast:COASTAL_BOATYARD_CAST});
 for(const[id,map]of Object.entries(base.maps))if(id!=='harbourlookout'&&JSON.stringify(built.maps[id])!==JSON.stringify(map))throw Error('Changed earlier compiled map '+id);
 for(const[id,map]of Object.entries(built.maps))if(COASTAL_BOATYARD_IDS[id])built.maps[id]=coastalBoatyardCradleSupport(map);
 if(base.maps.harbourlookout){const actual=built.maps.harbourlookout;if(!actual?.interactions.some(i=>i.id===COASTAL_BOATYARD_ARRIVAL_PASSAGE))throw Error('Compiler must retain current Arrival map ID and append only the prepared passage');}
 return built;
}
