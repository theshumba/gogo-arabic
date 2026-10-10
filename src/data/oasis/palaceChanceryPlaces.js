import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
export const PALACE_CHANCERY_DISTRICT_ID='royal_palace:letter_chancery';
export const PALACE_CHANCERY_NAMES={palaceChanceryCourt:'The Chancery despatch court',palaceChanceryAddresses:'The address desk',palaceChanceryWriting:'The letter writing room',palaceChanceryCollation:'The collation room',palaceChanceryLibrary:'The library correspondent',palaceChanceryGarden:'The garden correspondent'};
export const PALACE_CHANCERY_IDS=Object.fromEntries(Object.keys(PALACE_CHANCERY_NAMES).map(id=>[id,PALACE_CHANCERY_DISTRICT_ID+':'+id]));
export const PALACE_CHANCERY_CAST=[['palaceChanceryMaha','Maha','palace_chancery_maha'],['palaceChanceryRaif','Raif','palace_chancery_raif'],['palaceChanceryJumana','Jumana','palace_chancery_jumana'],['palaceChanceryTalal','Talal','palace_chancery_talal'],['palaceChanceryMarwa','Marwa','palace_chancery_marwa'],['palaceChanceryRiyad','Riyad','palace_chancery_riyad']];
const person=(id,x,y,activity)=>({id,x,y,dir:'left',activity:'palace-chancery-'+activity});
const paths=(w,h,rows)=>nativePaths(w,h,rows).map(r=>r.replaceAll('p','='));
const card=(id,x,y,asset,activity,extra={})=>[table(id+'-table',x,y),item(id+'-card','palaceChancery-'+asset,x,y,id+'-table','palace-chancery-'+activity,extra)];
const study=(id,x,y)=>card(id+'-study',x,y,'study','study',{study:id});
const room=(id,objects,people)=>({name:PALACE_CHANCERY_NAMES[id],districtId:PALACE_CHANCERY_DISTRICT_ID,w:36,h:30,interior:true,floor:'mountain-stone',nativeGroundLayers:true,start:{x:18,y:26,dir:'up'},ground:Array.from({length:30},(_,y)=>y<2||y===29?'#'.repeat(36):'#'+'.'.repeat(34)+'#'),objects,people});
const front=(id,x,y,to)=>art(id,'palaceChancery-office',x,y,6,3,{doors:[{x:x+3,y:y+2,to,ax:18,ay:26,dir:'up'}]});
export const PALACE_CHANCERY_SPACES={
 palaceChanceryCourt:{name:PALACE_CHANCERY_NAMES.palaceChanceryCourt,districtId:PALACE_CHANCERY_DISTRICT_ID,w:72,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'parapet',nativeGroundLayers:true,start:{x:36,y:30,dir:'up'},ground:paths(72,48,[[32,18,8,26],[12,26,48,10]]),objects:[
  front('palaceChancery-address-front',11,21,'palaceChanceryAddresses'),front('palaceChancery-writing-front',25,17,'palaceChanceryWriting'),front('palaceChancery-collation-front',43,17,'palaceChanceryCollation'),front('palaceChancery-library-front',56,21,'palaceChanceryLibrary'),
  ...card('palaceChancery-despatch',33,27,'mail','despatch'),...study('palaceChanceryCourt',39,29),art('palaceChancery-court-bench','ridge-arrival-bench',29,32,3,1,{activity:'palace-chancery-rest'}),
  exit('palaceChancery-arrival-return',36,43,'palaceArrivalCourt',28,43,'down',{requiresIntegration:true,normalRequiresFact:'palaceArrivalPassed'}),exit('palaceChancery-garden-path',65,31,'palaceChanceryGarden',24,26,'right'),
 ],people:[person('palaceChanceryMaha',36,28,'coordinator')]},
 palaceChanceryAddresses:room('palaceChanceryAddresses',[
  ...card('palaceChancery-addresses',16,13,'address','addresses'),...study('palaceChanceryAddresses',23,22),{id:'palaceChancery-address-shelf',kind:'bookshelf',x:4,y:4,w:2},door('palaceChancery-address-return',18,28,'palaceChanceryCourt',14,24),
 ],[person('palaceChanceryRaif',18,15,'address-clerk')]),
 palaceChanceryWriting:room('palaceChanceryWriting',[
  ...card('palaceChancery-original',12,10,'original','original'),...card('palaceChancery-amendment',22,10,'blank','amendment'),...card('palaceChancery-letter-one',12,18,'blank','compose',{letter:'one'}),...card('palaceChancery-letter-two',22,18,'blank','compose',{letter:'two'}),...study('palaceChanceryWriting',25,24),{id:'palaceChancery-writing-shelf',kind:'bookshelf',x:4,y:4,w:2},door('palaceChancery-writing-return',18,28,'palaceChanceryCourt',28,20),
 ],[person('palaceChanceryJumana',17,15,'writer')]),
 palaceChanceryCollation:room('palaceChanceryCollation',[
  ...card('palaceChancery-reading-map',9,10,'reading-map','attach',{attachment:'reading-map'}),...card('palaceChancery-garden-plan',18,10,'garden-plan','attach',{attachment:'garden-plan'}),...card('palaceChancery-time-card',27,10,'time-card','attach',{attachment:'time-card'}),...card('palaceChancery-collation',16,19,'collation','collate'),...study('palaceChanceryCollation',25,24),door('palaceChancery-collation-return',18,28,'palaceChanceryCourt',46,20),
 ],[person('palaceChanceryTalal',18,17,'collator')]),
 palaceChanceryLibrary:room('palaceChanceryLibrary',[
  ...card('palaceChancery-library-receipt',16,13,'blank','receipt'),...study('palaceChanceryLibrary',23,22),{id:'palaceChancery-library-shelf',kind:'bookshelf',x:5,y:4,w:2},art('palaceChancery-library-bench','ridge-arrival-bench',8,23,3,1,{activity:'palace-chancery-rest'}),door('palaceChancery-library-return',18,28,'palaceChanceryCourt',59,24),
 ],[person('palaceChanceryMarwa',18,15,'library-correspondent')]),
 palaceChanceryGarden:{name:PALACE_CHANCERY_NAMES.palaceChanceryGarden,districtId:PALACE_CHANCERY_DISTRICT_ID,w:64,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'parapet',nativeGroundLayers:true,start:{x:24,y:26,dir:'right'},ground:paths(64,48,[[3,23,49,8],[26,19,8,17]]),objects:[
  ...card('palaceChancery-garden-receipt',28,23,'blank','receipt'),...study('palaceChanceryGarden',21,29),art('palaceChancery-garden-bench','ridge-arrival-bench',33,30,3,1,{activity:'palace-chancery-rest'}),art('palaceChancery-garden-plan-board','palaceChancery-garden-board',38,20,4,2,{look:'The garden plan refers to a future review. Despatch does not claim that the meeting happened.'}),exit('palaceChancery-garden-return',4,26,'palaceChanceryCourt',64,31,'left'),
 ],people:[person('palaceChanceryRiyad',29,27,'garden-correspondent')]},
};
export const PALACE_CHANCERY_RETURNS=Object.fromEntries(PALACE_CHANCERY_CAST.map(([id])=>[id,id]));
