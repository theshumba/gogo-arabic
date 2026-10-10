// Prepared physical connection only. This module neither registers places nor awards a page.
import {nativeExit,nativeDoor,nativeSpaceBlocked} from './nativePlaceTools.js';
import {COASTAL_ARRIVAL_SPACES} from './coastalArrivalPlaces.js';
import {MOUNTAIN_SCHOLAR_MAP,MOUNTAIN_SCHOLAR_SPACES} from './mountainScholarPlaces.js';
import {projectCoastalArrivalSpace} from './coastalArrivalProjection.js';
import {freshCoastalArrivalWork} from './coastalArrivalWork.js';

export const COASTAL_ARRIVAL_PREVIOUS_PAGES=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp','mountain_village'];
export const COASTAL_ARRIVAL_MOUNTAIN_PASSAGE='mountain-scholar-coastal-passage';
export const COASTAL_ARRIVAL_MOUNTAIN_RETURN={map:MOUNTAIN_SCHOLAR_MAP,position:{x:27,y:22,dir:'up'}};
const gate={requires:['mountainMasterPassed'],requiresMasterPage:'mountain_village',requiresMasterPages:[...COASTAL_ARRIVAL_PREVIOUS_PAGES],gateLabel:'The Coastal road',gateMessage:'Pass Adila’s Mountain trial before taking the Coastal road.',pageGateMessage:'Collect the Mountain manuscript page and keep all six earlier pages before taking the Coastal road.'};

export function coastalArrivalConnectedSourceSpaces(){
 const scholar=MOUNTAIN_SCHOLAR_SPACES[MOUNTAIN_SCHOLAR_MAP],entrance=COASTAL_ARRIVAL_SPACES.harbourarrival;
 const passage={...nativeDoor(COASTAL_ARRIVAL_MOUNTAIN_PASSAGE,27,23,'harbourarrival',6,26),...gate,look:'The eastern passage leads down to the harbour entrance after the Mountain manuscript page is collected.'};
 const earlierReturn=entrance.objects.find(o=>o.id==='quay-entrance-mountain-return');
 if(!earlierReturn?.requiresIntegration||earlierReturn.warp?.to!=='mountain-scholar-return-pending')throw Error('Expected the explicit unresolved Coastal return.');
 const returnPath=nativeExit(earlierReturn.id,earlierReturn.x,earlierReturn.y,MOUNTAIN_SCHOLAR_MAP,27,22,'up');
 for(const [space,point]of [[scholar,passage],[scholar,COASTAL_ARRIVAL_MOUNTAIN_RETURN.position],[entrance,{x:6,y:26}],[entrance,returnPath]]){
  if(nativeSpaceBlocked(space,point.x,point.y)||space.people.some(p=>p.x===point.x&&p.y===point.y))throw Error('The prepared Coastal passage must be clear and unoccupied.');
 }
 return {...COASTAL_ARRIVAL_SPACES,[MOUNTAIN_SCHOLAR_MAP]:{...scholar,objects:[...scholar.objects,passage]},harbourarrival:{...entrance,objects:entrance.objects.map(o=>o===earlierReturn?returnPath:o)}};
}

// The compiled idle scene must display both finite rack crates before a journey leaf exists.
export function coastalArrivalConnectedInitialSpaces(){
 const spaces=coastalArrivalConnectedSourceSpaces(),work=freshCoastalArrivalWork();
 for(const id of Object.keys(COASTAL_ARRIVAL_SPACES)){
  const cargo=projectCoastalArrivalSpace(id,work).objects.filter(o=>['quay-crate-one','quay-crate-two'].includes(o.id));
  if(cargo.length)spaces[id]={...spaces[id],objects:[...spaces[id].objects,...cargo]};
 }
 return spaces;
}
