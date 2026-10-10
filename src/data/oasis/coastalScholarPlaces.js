import {nativeTable as table,surfaceItem as item,nativeDoor as door,nativeArt as art} from './nativePlaceTools.js';
export const COASTAL_SCHOLAR_MAP='coastalScholarRoom',COASTAL_SCHOLAR_PERSON='coastalScholarMaryam',COASTAL_SCHOLAR_FOLIO='coastalScholar-folio-card';
export const COASTAL_SCHOLAR_NAMES={[COASTAL_SCHOLAR_MAP]:'The Coastal manuscript room'};
export const COASTAL_SCHOLAR_IDS={[COASTAL_SCHOLAR_MAP]:'coastal_port:scholar:manuscript-room'};
export const COASTAL_SCHOLAR_CAST=[[COASTAL_SCHOLAR_PERSON,'Maryam','coastalScholar_maryam']];
export const COASTAL_SCHOLAR_ART=Object.fromEntries(['folio-closed','folio-open','recap-arrival','recap-boatyard','recap-travel','recap-islets','recap-deliveries','recap-voyage'].map(id=>['coastalScholar-'+id,{w:32,h:24,original:'scripts/coastalScholarStudy.py',review:'pending-owner-review'}]));
COASTAL_SCHOLAR_ART['coastalScholar-door-frame']={w:32,h:64,original:'scripts/coastalScholarStudy.py',review:'pending-owner-review'};
const cards=(id,x,y,asset,activity,extra={})=>[{...table('coastalScholar-'+id+'-table',x,y),activity,coastalScholarMomentId:'coastalScholar-'+id+'-card',...extra},item('coastalScholar-'+id+'-card','coastalScholar-'+asset,x,y,'coastalScholar-'+id+'-table',activity,extra)];
export const COASTAL_SCHOLAR_RECAP_LAYOUT=[['arrival',6,8],['boatyard',14,8],['travel',22,8],['islets',6,14],['deliveries',14,14],['voyage',22,14]];
export const COASTAL_SCHOLAR_SPACES={
 [COASTAL_SCHOLAR_MAP]:{name:COASTAL_SCHOLAR_NAMES[COASTAL_SCHOLAR_MAP],districtId:'coastal_port:scholar',w:32,h:28,interior:true,floor:'mountain-boards',nativeGroundLayers:true,start:{x:16,y:24,dir:'up'},ground:Array.from({length:28},(_,y)=>y<2||y===27?'#'.repeat(32):'#'+'.'.repeat(30)+'#'),objects:[...COASTAL_SCHOLAR_RECAP_LAYOUT.flatMap(([id,x,y])=>cards('recap-'+id,x,y,'recap-'+id,'coastal-scholar-recap',{recap:id})),...cards('folio',20,20,'folio-closed','coastal-scholar-page'),door('coastalScholar-return',16,26,'coastalVoyageCouncil',26,21)],people:[{id:COASTAL_SCHOLAR_PERSON,x:13,y:21,dir:'right',activity:'coastal-scholar'}]},
};
export const COASTAL_SCHOLAR_ENTRY=art('coastalScholar-door-frame','coastalScholar-door-frame',27,20,2,1,{doors:[{x:28,y:20,to:COASTAL_SCHOLAR_MAP,ax:16,ay:24,dir:'up',requires:['coastalVoyagePassed'],requiresMasterPages:['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp','mountain_village'],requiresCoastalVoyageStory:true,requiresCoastalVoyageTrialHistory:true}],look:'Maryam keeps the six Coastal accounts in the manuscript room. Her separate folio requires an actual scholar pass.'});
export const COASTAL_SCHOLAR_POSE={map:COASTAL_SCHOLAR_MAP,position:{x:14,y:21,dir:'left'}};
export const COASTAL_SCHOLAR_FOLIO_POSE={map:COASTAL_SCHOLAR_MAP,position:{x:21,y:21,dir:'up'}};
