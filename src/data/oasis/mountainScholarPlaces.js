import {nativeTable as table,surfaceItem as item,nativeDoor as door} from './nativePlaceTools.js';
import {MOUNTAIN_SCHOLAR_FACTS,MOUNTAIN_SCHOLAR_PREVIOUS_PAGES} from './mountainScholarCurriculum.js';

// Source proposal only: one room/one cast row keeps Mountain at 37 places/37 people.
// Reused original native assets retain their identity. Still/owner review is pending.
export const MOUNTAIN_SCHOLAR_MAP='mountainscholarroom';
export const MOUNTAIN_SCHOLAR_PERSON='mountainadilascholar';
export const MOUNTAIN_SCHOLAR_FOLIO='mountain-scholar-folio-card';
export const MOUNTAIN_SCHOLAR_NAMES={[MOUNTAIN_SCHOLAR_MAP]:'The Mountain manuscript room'};
export const MOUNTAIN_SCHOLAR_IDS={[MOUNTAIN_SCHOLAR_MAP]:'mountain_village:scholar:manuscript-room'};
export const MOUNTAIN_SCHOLAR_CAST=[[MOUNTAIN_SCHOLAR_PERSON,'Adila','mountain_scholar_adila']];
export const MOUNTAIN_SCHOLAR_ART=Object.fromEntries(['closed','open'].map(stage=>['mountain-scholar-folio-'+stage,{w:32,h:24,original:'scripts/mountainScholar-art.py'}]));
const cards=(id,x,y,asset,activity,extra={})=>[table(id+'-table',x,y),item(id+'-card',asset,x,y,id+'-table',activity,extra)];
export const MOUNTAIN_SCHOLAR_RECAP_LAYOUT=[
 ['arrival',6,8,'ridge-arrival-condition-card'],['healer',14,8,'pass-needs-account'],['hearth',22,8,'pass-current-plan'],
 ['weather',6,14,'pass-weather-account'],['shelter',14,14,'pass-needs-account'],['departure',22,14,'pass-corrected-retelling'],
];
export const MOUNTAIN_SCHOLAR_SPACES={
 [MOUNTAIN_SCHOLAR_MAP]:{name:MOUNTAIN_SCHOLAR_NAMES[MOUNTAIN_SCHOLAR_MAP],districtId:'mountain_village:scholar',w:32,h:26,interior:true,floor:'mountain-boards',nativeGroundLayers:true,start:{x:16,y:21,dir:'up'},ground:Array.from({length:26},(_,y)=>y<2||y===25?'#'.repeat(32):'#'+'.'.repeat(30)+'#'),objects:[
  ...MOUNTAIN_SCHOLAR_RECAP_LAYOUT.flatMap(([id,x,y,asset])=>cards('mountain-scholar-'+id,x,y,asset,'mountain-scholar-recap',{recap:id})),
  ...cards('mountain-scholar-folio',14,19,'mountain-scholar-folio-closed','mountain-scholar'),
  door('mountain-scholar-return',16,23,'passlanding',62,32),
 ],people:[{id:MOUNTAIN_SCHOLAR_PERSON,x:13,y:20,dir:'right',activity:'mountain-scholar'}]},
};
// Apply only after the live Pass jobs finish. No source place is silently registered.
const entryGate={requires:[...MOUNTAIN_SCHOLAR_FACTS],requiresMasterPage:'bedouin_camp',requiresMasterPages:[...MOUNTAIN_SCHOLAR_PREVIOUS_PAGES],gateLabel:'Mountain manuscript room',gateMessage:'Pass all six Mountain district trials before meeting Adila.',pageGateMessage:'Keep all five earlier manuscript pages before visiting the Mountain scholar.'};
export const MOUNTAIN_SCHOLAR_ENTRY={id:'pass-landing-scholar-front',kind:'native-art',asset:'pass-station-front',x:58,y:29,w:8,h:3,...entryGate,look:'Adila keeps the checked Mountain accounts in the manuscript room through this door.',doors:[{x:62,y:31,to:MOUNTAIN_SCHOLAR_MAP,ax:16,ay:21,dir:'up',...entryGate}]};
export const MOUNTAIN_SCHOLAR_TRIAL_MOMENT={id:MOUNTAIN_SCHOLAR_PERSON,activity:'mountain-scholar',map:MOUNTAIN_SCHOLAR_MAP,trial:true};
export const MOUNTAIN_SCHOLAR_POSE={map:MOUNTAIN_SCHOLAR_MAP,position:{x:12,y:20,dir:'right'}};
