// Unregistered native place source. Registration/art are separate, never implied by these layouts.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
export const COASTAL_ARRIVAL_DISTRICT_ID='coastal_port:arrival_quay';
export const COASTAL_ARRIVAL_NAMES={harbourarrival:'The harbour entrance',arrivalquay:'The arrival quay',quaywarehouse:'The quay storehouse',receiptroom:'The record room',sailorrest:'The travellers’ court',harbourlookout:'The harbour lookout'};
export const COASTAL_ARRIVAL_IDS=Object.fromEntries(Object.keys(COASTAL_ARRIVAL_NAMES).map(id=>[id,`${COASTAL_ARRIVAL_DISTRICT_ID}:${id}`]));
export const COASTAL_ARRIVAL_CAST=[['quayhudacoordinator','Huda','quay_huda'],['quayadilsailor','Adil','quay_adil'],['quaybasmakeeper','Basma','quay_basma'],['quayfadilclerk','Fadil','quay_fadil'],['quaysalwatraveller','Salwa','quay_salwa'],['quayaminmentor','Amin','quay_amin']];
export const COASTAL_ARRIVAL_ART_CONTRACT={nativeViewport:256,tileSize:16,castWidth:16,castHeight:24,faceless:true,registered:false,
 pieces:{'coastal-arrival-quay-edge':{w:64,h:32},'coastal-arrival-ship':{w:112,h:80},'coastal-arrival-house':{w:96,h:80},'coastal-arrival-lighthouse':{w:48,h:80},'coastal-arrival-crate':{w:16,h:16},'coastal-arrival-empty-rack':{w:48,h:24},'coastal-arrival-bag':{w:16,h:16},'coastal-arrival-arrival-account':{w:32,h:24},'coastal-arrival-old-manifest':{w:32,h:24},'coastal-arrival-revised-manifest':{w:32,h:24},'coastal-arrival-receipt':{w:32,h:24},'coastal-arrival-coast-card':{w:32,h:24},'coastal-arrival-compass-card':{w:32,h:24},'coastal-arrival-gate-canopy':{w:96,h:64},'coastal-arrival-canopy-post':{w:16,h:48}},
 status:'Isolated original pixel study exists under .local/coastalArrival/study. Candidate compositions and cast await owner review; production art is unregistered.'};
const person=(id,x,y,activity,dir='down')=>({id,x,y,dir,activity});
const paths=(w,h,r)=>nativePaths(w,h,r).map(x=>x.replaceAll('p','='));
const card=(id,x,y,asset,activity,extra={})=>[table(id+'-table',x,y),item(id+'-card','coastal-arrival-'+asset,x,y,id+'-table',activity,extra)];
const study=(id,x,y)=>card('quay-study:'+id,x,y,'coast-card','coastal-arrival-study',{study:id});
const room=(id,w,h,objects,people)=>({name:COASTAL_ARRIVAL_NAMES[id],districtId:COASTAL_ARRIVAL_DISTRICT_ID,w,h,interior:true,floor:'mountain-boards',nativeGroundLayers:true,start:{x:14,y:h-4,dir:'up'},ground:Array.from({length:h},(_,y)=>y<2||y===h-1?'#'.repeat(w):'#'+'.'.repeat(w-2)+'#'),objects,people});
const front=(id,x,y,to)=>art(id,'coastal-arrival-house',x,y,6,3,{doors:[{x:x+3,y:y+2,to,ax:14,ay:24,dir:'up'}]});
export const COASTAL_ARRIVAL_SPACES={
 harbourarrival:{name:COASTAL_ARRIVAL_NAMES.harbourarrival,districtId:COASTAL_ARRIVAL_DISTRICT_ID,w:72,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,start:{x:27,y:26,dir:'right'},ground:paths(72,48,[[0,23,72,8],[25,15,30,8],[25,29,28,10]]),objects:[
  art('quay-entrance-gate','coastal-arrival-gate-canopy',24,24,6,1,{solid:false}),art('quay-entrance-west-post','coastal-arrival-canopy-post',24,24,1,1),art('quay-entrance-east-post','coastal-arrival-canopy-post',29,24,1,1),
  ...card('quay-entrance-account',33,23,'arrival-account','coastal-arrival-arrival-reading'),...study('harbourarrival',23,33),art('quay-entrance-bench','ridge-arrival-bench',38,31,3,1,{activity:'coastal-arrival-rest'}),
  // Return destination must be supplied by the earned Mountain scholar integration, not guessed.
  exit('quay-entrance-mountain-return',4,26,'mountain-scholar-return-pending',0,0,'left',{requiresIntegration:true}),exit('quay-entrance-quay-path',67,26,'arrivalquay',6,28,'right'),
 ],people:[person('quayhudacoordinator',29,26,'coastal-arrival-coordinator','left')]},
 arrivalquay:{name:COASTAL_ARRIVAL_NAMES.arrivalquay,districtId:COASTAL_ARRIVAL_DISTRICT_ID,w:80,h:52,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,start:{x:28,y:28,dir:'right'},ground:paths(80,52,[[0,25,80,8],[24,14,10,28],[15,17,50,7],[19,35,49,8]]).map((row,y)=>y>=35?'~'.repeat(80):row),objects:[
  front('quay-storehouse-front',38,24,'quaywarehouse'),front('quay-record-front',53,24,'receiptroom'),
  {...table('quay-cargo-rack',25,25,'Two separately labelled crates occupy this supported rack until collected.'),activity:'coastal-arrival-cargo'},
  art('quay-moored-ship','coastal-arrival-ship',26,37,7,3,{solid:false,look:'The ship stays outside the walkable quay. No boarding or sailing is implied.'}),
  ...Array.from({length:20},(_,i)=>art('quay-water-edge:'+i,'coastal-arrival-quay-edge',i*4,34,4,1)),...card('quay-original-manifest',33,32,'old-manifest','coastal-arrival-manifest-check'),...study('arrivalquay',20,31),
  exit('quay-arrival-return',4,28,'harbourarrival',64,26,'left'),exit('quay-rest-path',75,28,'sailorrest',6,26,'right'),exit('quay-lookout-path',29,8,'harbourlookout',31,38,'up'),
 ],people:[person('quayadilsailor',29,28,'coastal-arrival-sailor','left')]},
 quaywarehouse:room('quaywarehouse',32,28,[
  {...table('quay-warehouse-delivery',8,12,'A supported delivery bench receives only the crate named in the current account.'),activity:'coastal-arrival-delivery'},...card('quay-warehouse-record',18,9,'receipt','coastal-arrival-first-reading'),...study('quaywarehouse',22,15),{id:'quay-warehouse-files',kind:'bookshelf',x:5,y:5,w:2},door('quay-warehouse-return',14,26,'arrivalquay',41,28),
 ],[person('quaybasmakeeper',13,11,'coastal-arrival-keeper','left')]),
 receiptroom:room('receiptroom',32,28,[
  ...card('quay-record-earlier',8,9,'old-manifest','coastal-arrival-old-reading'),...card('quay-record-current',19,9,'revised-manifest','coastal-arrival-revised-reading'),...study('receiptroom',22,15),{id:'quay-record-files',kind:'bookshelf',x:24,y:5,w:2},door('quay-record-return',14,26,'arrivalquay',56,28),
 ],[person('quayfadilclerk',14,11,'coastal-arrival-clerk','left')]),
 sailorrest:{name:COASTAL_ARRIVAL_NAMES.sailorrest,districtId:COASTAL_ARRIVAL_DISTRICT_ID,w:64,h:44,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,start:{x:28,y:26,dir:'right'},ground:paths(64,44,[[0,23,51,8],[22,16,20,18]]).map((r,y)=>y>=35?'~'.repeat(64):r),objects:[
  art('quay-court-shade','ridge-arrival-shade',23,24,6,1,{solid:false}),art('quay-court-west-post','ridge-arrival-shade-post',23,24,1,1),art('quay-court-east-post','ridge-arrival-shade-post',28,24,1,1),
  art('quay-rest-bench','ridge-arrival-covered-bench',24,23,3,1,{activity:'coastal-arrival-rest'}),{...table('quay-court-delivery',35,23,'A supported receipt bench keeps the arriving crate outside the resting aisle.'),activity:'coastal-arrival-delivery'},...card('quay-court-receipt',35,30,'receipt','coastal-arrival-second-reading'),art('quay-traveller-bag','coastal-arrival-bag',31,23,1,1,{look:'Salwa’s own bag stays beside her bench; it is not cargo.'}),...study('sailorrest',20,32),exit('quay-court-quay-return',4,26,'arrivalquay',72,28,'left'),
 ],people:[person('quaysalwatraveller',29,26,'coastal-arrival-traveller','left')]},
 harbourlookout:{name:COASTAL_ARRIVAL_NAMES.harbourlookout,districtId:COASTAL_ARRIVAL_DISTRICT_ID,w:64,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,start:{x:31,y:30,dir:'up'},ground:paths(64,48,[[28,17,8,27],[18,24,31,9]]).map((r,y)=>y<23?'~'.repeat(64):r),objects:[
  art('quay-lighthouse','coastal-arrival-lighthouse',34,31,3,2,{look:'The lighthouse stands beside the coast comparison, away from the walking aisle.'}),...card('quay-lookout-coast',25,27,'coast-card','coastal-arrival-discovery'),...card('quay-lookout-compass',34,25,'compass-card','coastal-arrival-directions'),...study('harbourlookout',38,33),exit('quay-lookout-quay-return',31,41,'arrivalquay',29,11,'down'),
 ],people:[person('quayaminmentor',30,29,'coastal-arrival-mentor','right')]},
};
export const COASTAL_ARRIVAL_CARGO={one:{id:'one',source:{map:'arrivalquay',object:'quay-cargo-rack',slot:0}},two:{id:'two',source:{map:'arrivalquay',object:'quay-cargo-rack',slot:1}}};
export const COASTAL_ARRIVAL_DESTINATIONS={warehouse:{map:'quaywarehouse',object:'quay-warehouse-delivery'},court:{map:'sailorrest',object:'quay-court-delivery'}};
export const COASTAL_ARRIVAL_RETURNS={coordinator:'quayhudacoordinator',sailor:'quayadilsailor',keeper:'quaybasmakeeper',clerk:'quayfadilclerk',traveller:'quaysalwatraveller',mentor:'quayaminmentor'};
