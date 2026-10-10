import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
export const PALACE_GARDENS_DISTRICT_ID='royal_palace:gardens';
export const PALACE_GARDENS_NAMES={palaceGardensCourt:'The shared garden court',palaceGardensWater:'The two water passages',palaceGardensPavilion:'The visitor pavilion',palaceGardensKeeper:'The keeper room',palaceGardensSeed:'The seed room',palaceGardensShelter:'The visitor shelter'};
const stable=['garden-court','water-path','garden-pavilion','keeper-room','seed-room','visitor-shelter'];
export const PALACE_GARDENS_IDS=Object.fromEntries(Object.keys(PALACE_GARDENS_NAMES).map((id,i)=>[id,PALACE_GARDENS_DISTRICT_ID+':'+stable[i]]));
export const PALACE_GARDENS_CAST=[['palaceGardensNaima','Naima','palace_gardens_naima'],['palaceGardensWajdi','Wajdi','palace_gardens_wajdi'],['palaceGardensZuhair','Zuhair','palace_gardens_zuhair'],['palaceGardensHazim','Hazim','palace_gardens_hazim'],['palaceGardensNashwa','Nashwa','palace_gardens_nashwa'],['palaceGardensMaysa','Maysa','palace_gardens_maysa']];
const person=(id,x,y,role)=>({id,x,y,dir:'left',activity:'palace-gardens-'+role});
const paths=(w,h,rows)=>nativePaths(w,h,rows).map(r=>r.replaceAll('p','='));
const card=(id,x,y,asset,activity,extra={})=>[table(id+'-table',x,y),item(id+'-card','palaceGardens-'+asset,x,y,id+'-table','palace-gardens-'+activity,extra)];
const study=(id,x,y)=>card(id+'-study',x,y,'study','study',{study:id});
const room=(id,objects,people)=>({name:PALACE_GARDENS_NAMES[id],districtId:PALACE_GARDENS_DISTRICT_ID,w:36,h:30,interior:true,floor:'mountain-stone',nativeGroundLayers:true,start:{x:18,y:26,dir:'up'},ground:Array.from({length:30},(_,y)=>y<2||y===29?'#'.repeat(36):'#'+'.'.repeat(34)+'#'),objects,people});
const front=(id,x,y,to)=>art(id,'palaceGardens-office',x,y,6,3,{doors:[{x:x+3,y:y+2,to,ax:18,ay:26,dir:'up'}]});
export const PALACE_GARDENS_SPACES={
 palaceGardensCourt:{name:PALACE_GARDENS_NAMES.palaceGardensCourt,districtId:PALACE_GARDENS_DISTRICT_ID,w:72,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'parapet',nativeGroundLayers:true,start:{x:36,y:30,dir:'up'},ground:paths(72,48,[[32,18,8,26],[12,26,48,10]]),objects:[
  front('palaceGardens-keeper-front',25,17,'palaceGardensKeeper'),front('palaceGardens-seed-front',43,17,'palaceGardensSeed'),front('palaceGardens-shelter-front',56,21,'palaceGardensShelter'),...card('palaceGardens-original-plan',33,27,'original-plan','original-plan'),...study('palaceGardensCourt',39,29),art('palaceGardens-court-bench','ridge-arrival-bench',29,32,3,1,{activity:'palace-gardens-rest'}),art('palaceGardens-court-flowerbed','palaceGardens-flowerbed',16,23,3,2),exit('palaceGardens-water-path',10,31,'palaceGardensWater',36,32,'left'),exit('palaceGardens-pavilion-path',65,31,'palaceGardensPavilion',24,26,'right'),exit('palaceGardens-gallery-return',36,43,'palaceGalleryCourt',28,40,'down',{requiresIntegration:true,normalRequiresFact:'palaceGalleryPassed'}),
 ],people:[person('palaceGardensNaima',36,28,'custodian')]},
 palaceGardensWater:{name:PALACE_GARDENS_NAMES.palaceGardensWater,districtId:PALACE_GARDENS_DISTRICT_ID,w:72,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'parapet',nativeGroundLayers:true,start:{x:36,y:32,dir:'up'},ground:paths(72,48,[[18,23,34,10],[32,18,8,24],[20,10,4,15],[44,10,4,15]]),objects:[
  ...card('palaceGardens-east-inspection',44,24,'east-notice','inspect',{inspection:'east'}),...card('palaceGardens-west-inspection',20,24,'west-notice','inspect',{inspection:'west'}),art('palaceGardens-fountain','palaceGardens-fountain-running',32,19,4,2,{activity:'palace-gardens-fountain'}),...study('palaceGardensWater',39,30),
  art('palaceGardens-east-barrier','palaceGardens-route-closed',44,18,4,1,{route:'east'}),art('palaceGardens-west-barrier','palaceGardens-route-closed',20,18,4,1,{route:'west'}),
  ...[19,24,43,48].map((x,i)=>art('palaceGardens-passage-hedge-'+i,'palaceGardens-hedge-run',x,11,1,8)),art('palaceGardens-water-bench','ridge-arrival-bench',29,34,3,1,{activity:'palace-gardens-rest'}),exit('palaceGardens-water-return',36,43,'palaceGardensCourt',11,31,'down'),
 ],people:[person('palaceGardensWajdi',36,28,'inspector')]},
 palaceGardensPavilion:{name:PALACE_GARDENS_NAMES.palaceGardensPavilion,districtId:PALACE_GARDENS_DISTRICT_ID,w:64,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'parapet',nativeGroundLayers:true,start:{x:24,y:26,dir:'right'},ground:paths(64,48,[[3,23,49,8],[26,19,8,17]]),objects:[
  ...card('palaceGardens-pavilion-original',28,23,'original-plan','original-plan'),...card('palaceGardens-corrected-plan',34,23,'blank','reserve'),...study('palaceGardensPavilion',21,29),art('palaceGardens-pergola','palaceGardens-pergola',27,20,3,1),art('palaceGardens-pavilion-bench','ridge-arrival-bench',33,30,3,1,{activity:'palace-gardens-rest'}),art('palaceGardens-pavilion-flowers','palaceGardens-flowerbed',40,28,3,2),exit('palaceGardens-pavilion-return',4,26,'palaceGardensCourt',64,31,'left'),
 ],people:[person('palaceGardensZuhair',29,27,'visitor')]},
 palaceGardensKeeper:room('palaceGardensKeeper',[
  ...card('palaceGardens-water-allocation',16,13,'allocation','allocation'),...study('palaceGardensKeeper',23,22),{id:'palaceGardens-keeper-shelf',kind:'bookshelf',x:4,y:4,w:2},door('palaceGardens-keeper-return',18,28,'palaceGardensCourt',28,20),
 ],[person('palaceGardensHazim',18,15,'gardener')]),
 palaceGardensSeed:room('palaceGardensSeed',[
  art('palaceGardens-west-bed','palaceGardens-bed-dry',10,10,3,2,{activity:'palace-gardens-water-bed',bed:'west'}),art('palaceGardens-east-bed','palaceGardens-bed-dry',22,10,3,2,{activity:'palace-gardens-water-bed',bed:'east'}),...card('palaceGardens-seed-marker',8,20,'seed-marker','discovery'),...study('palaceGardensSeed',25,24),door('palaceGardens-seed-return',18,28,'palaceGardensCourt',46,20),
 ],[person('palaceGardensNashwa',17,15,'seed-keeper')]),
 palaceGardensShelter:room('palaceGardensShelter',[
  ...card('palaceGardens-review-plan',16,13,'blank','review'),...study('palaceGardensShelter',23,22),art('palaceGardens-shelter-bench','ridge-arrival-bench',8,23,3,1,{activity:'palace-gardens-rest'}),door('palaceGardens-shelter-return',18,28,'palaceGardensCourt',59,24),
 ],[person('palaceGardensMaysa',18,15,'reviewer')]),
};
