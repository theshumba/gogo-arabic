// Healer's Court native placement definitions. Teaching, story and earned learning stay separate.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
const district='mountain_village:healers_court';
export const MOUNTAIN_HEALER_NAMES={healercourt:'The waiting court',healerreception:'The reception',healerquietroom:'The quiet room',healerherbgarden:'The tended garden',healerfamilyhouse:'The family message house',healerspringwalk:'The spring walkway'};
export const MOUNTAIN_HEALER_IDS=Object.fromEntries(Object.keys(MOUNTAIN_HEALER_NAMES).map((id,i)=>[id,district+':'+['court','reception','quiet-room','herb-garden','family-house','spring-walkway'][i]]));
export const MOUNTAIN_HEALER_CAST=[['courtsihamsteward','Siham','healer_siham'],['courtanwarhealer','Anwar','healer_anwar'],['courtbadrvisitor','Badr','healer_badr'],['courtruqayyavisitor','Ruqayya','healer_ruqayya'],['courtmunaaccompanier','Muna','healer_muna'],['courtsamargardener','Samar','healer_samar']];
export const MOUNTAIN_HEALER_WORD_IDS=['siha','marad','sudaa','intizar','mumarrid','tabib','iyada','inaya','nazafa','minshafa','idhn','qalaq','udhun','isaba','tanaffus','jurh','humma','sinn','sadr','dimad','aynEye','nabd'];
export const MOUNTAIN_HEALER_ART=Object.fromEntries([
 ['reception-front',144,96],['quiet-front',112,96],['family-front',128,96],['desk',80,48],['partition',48,64],['laundry-shelf',48,48],['message-board',48,40],['request-record',32,24],['changed-record',32,24],['family-message',32,24],['towel',32,24],['held-towel',14,10],['prepared-chair',24,32],['prepared-bench',48,24],['garden-bed',64,48],['spring-pool',80,48],['wash-stand',48,48],['soap-dish',16,16],['seated-badr',16,24],
 ...MOUNTAIN_HEALER_WORD_IDS.map(id=>['word-'+id,32,24]),
].map(([id,w,h])=>['healer-'+id,{w,h,original:'scripts/build-mountain-healer-assets.py'}]));
const person=(id,x,y,activity,dir='down')=>({id,x,y,dir,activity});
const paths=(w,h,r)=>nativePaths(w,h,r).map(row=>row.replaceAll('p','='));
const cards=(id,x,y,asset,activity,extra={})=>[table(id+'-table',x,y),item(id+'-card',asset,x,y,id+'-table',activity,extra)];
const study=(id,x,y)=>cards('healer-study:'+id,x,y,'healer-request-record','healer-study',{study:id});
const cliff=(id,x,y,count)=>Array.from({length:count},(_,i)=>art(id+':'+i,'ridge-arrival-cliff',x+i*3,y,3,1));
const front=(id,asset,x,y,to,width,ax,ay)=>art(id,asset,x,y,width,3,{doors:[{x:x+Math.floor(width/2),y:y+2,to,ax,ay,dir:'up'}]});
const room=(id,w,h,objects,people,start={x:Math.floor(w/2),y:h-5,dir:'up'})=>({name:MOUNTAIN_HEALER_NAMES[id],districtId:district,w,h,interior:true,floor:'mountain-boards',nativeGroundLayers:true,start,ground:Array.from({length:h},(_,y)=>y<2||y===h-1?'#'.repeat(w):'#'+'.'.repeat(w-2)+'#'),objects,people});
export const MOUNTAIN_HEALER_SPACES={
 healercourt:{name:MOUNTAIN_HEALER_NAMES.healercourt,districtId:district,w:84,h:58,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:28,w:9,h:12},{x:75,y:28,w:9,h:12},{x:36,y:49,w:12,h:9}],start:{x:38,y:35,dir:'up'},ground:paths(84,58,[[0,31,84,7],[36,18,9,40],[20,28,46,13],[56,18,8,23],[18,36,10,9]]),objects:[
  front('healer-reception-front','healer-reception-front',32,18,'healerreception',9,16,19),front('healer-quiet-front','healer-quiet-front',57,20,'healerquietroom',7,13,17),front('healer-family-front','healer-family-front',17,40,'healerfamilyhouse',8,16,21),
  ...cliff('healer-court-upper-west',17,24,5),...cliff('healer-court-upper-east',46,24,3),...cliff('healer-court-lower-east',47,43,7),
  art('healer-court-shade','ridge-arrival-shade',39,26,6,1,{solid:false}),art('healer-court-shade-left','ridge-arrival-shade-post',39,27,1,1),art('healer-court-shade-right','ridge-arrival-shade-post',44,27,1,1),
  art('healer-court-requested-bench','ridge-arrival-bench',40,29,3,1,{activity:'healer-waiting-place',destination:'shade'}),art('healer-court-side-bench','ridge-arrival-bench',48,35,3,1,{activity:'healer-rest'}),
  ...cards('healer-court-requests',34,31,'healer-request-record','healer-request-account'),...study('healercourt',30,39),
  art('healer-court-pine-west','ridge-arrival-pine',15,28,2,1),art('healer-court-pine-east','ridge-arrival-pine',68,30,2,1),
  exit('healer-court-arrival-return',41,54,'ridgeentry',53,19,'left'),exit('healer-court-garden-path',4,34,'healerherbgarden',66,30,'left'),exit('healer-court-spring-path',79,34,'healerspringwalk',6,28,'right'),
 ],people:[person('courtbadrvisitor',43,34,'healer-quiet-request','left')]},
 healerreception:room('healerreception',32,24,[
  art('healer-reception-desk','healer-desk',11,9,5,2,{activity:'healer-reception-record'}),art('healer-reception-partition','healer-partition',23,10,3,1),
  art('healer-reception-laundry','healer-laundry-shelf',6,7,3,1),...cards('healer-reception-towel',7,10,'healer-towel','healer-towel-stock'),
  ...cards('healer-reception-appointment',18,9,'healer-request-record','healer-appointment'),...study('healerreception',5,16),
  art('healer-reception-bench','ridge-arrival-bench',19,14,3,1,{activity:'healer-rest'}),door('healer-reception-return',16,21,'healercourt',36,22),
 ],[person('courtsihamsteward',12,13,'healer-steward','left'),person('courtanwarhealer',19,11,'healer-description','down'),person('courtruqayyavisitor',21,16,'healer-family-request','left')]),
 healerquietroom:room('healerquietroom',28,22,[
  art('healer-quiet-chair','ridge-arrival-chair',9,13,2,1,{activity:'healer-waiting-place',destination:'inside'}),art('healer-quiet-side-bench','ridge-arrival-bench',18,13,3,1,{activity:'healer-rest'}),
  art('healer-quiet-screen','healer-partition',17,9,3,1),...cards('healer-quiet-account',5,9,'healer-changed-record','healer-changed-plan'),...study('healerquietroom',5,16),
  art('healer-quiet-pine','ridge-arrival-pine-planter',20,7,2,1),door('healer-quiet-return',13,19,'healercourt',60,24),
 ],[]),
 healerherbgarden:{name:MOUNTAIN_HEALER_NAMES.healerherbgarden,districtId:district,w:72,h:54,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:63,y:25,w:9,h:12},{x:30,y:45,w:12,h:9}],start:{x:34,y:31,dir:'up'},ground:paths(72,54,[[9,28,63,7],[31,17,7,37],[15,18,43,5],[14,19,7,24],[52,18,7,25]]),objects:[
  ...cliff('healer-garden-upper-edge',18,16,12),...cliff('healer-garden-lower-west',11,40,6),
  ...[[28,23],[36,23],[28,35],[36,35]].map(([x,y],i)=>art('healer-garden-bed:'+i,'healer-garden-bed',x,y,4,3,{activity:'healer-garden-plants',bed:i})),
  ...cards('healer-garden-record',32,21,'healer-request-record','healer-garden-memory'),...study('healerherbgarden',16,36),art('healer-garden-bench','ridge-arrival-bench',47,30,3,1,{activity:'healer-rest'}),
  art('healer-garden-pine','ridge-arrival-pine',55,38,2,1),exit('healer-garden-court-return',67,30,'healercourt',7,34,'right'),exit('healer-garden-spring-path',35,50,'healerspringwalk',39,7,'down'),
 ],people:[person('courtsamargardener',34,27,'healer-garden-keeper','left')]},
 healerfamilyhouse:room('healerfamilyhouse',32,26,[
  art('healer-family-notice','healer-message-board',7,9,3,1,{activity:'healer-family-message'}),...cards('healer-family-message',15,12,'healer-family-message','healer-relay-message'),
  art('healer-family-bench','ridge-arrival-bench',19,16,3,1,{activity:'healer-rest'}),art('healer-family-shelf','healer-laundry-shelf',23,8,3,1),
  ...study('healerfamilyhouse',7,18),door('healer-family-return',16,23,'healercourt',21,44),
 ],[person('courtmunaaccompanier',12,12,'healer-family-member','right')]),
 healerspringwalk:{name:MOUNTAIN_HEALER_NAMES.healerspringwalk,districtId:district,w:80,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:23,w:9,h:12},{x:35,y:0,w:12,h:9}],start:{x:35,y:27,dir:'right'},ground:paths(80,48,[[0,25,65,7],[36,0,8,32],[22,13,8,20],[54,13,8,25],[24,12,34,5]]),objects:[
  ...cliff('healer-spring-upper-west',13,20,5),...cliff('healer-spring-upper-east',47,20,6),...cliff('healer-spring-lower-edge',25,35,10),
  art('healer-spring-pool','healer-spring-pool',34,21,5,3,{activity:'healer-spring-water'}),art('healer-spring-wash-stand','healer-wash-stand',43,25,3,1,{activity:'healer-washing-place'}),
  ...cards('healer-spring-soap',49,25,'healer-soap-dish','healer-soap-look'),...study('healerspringwalk',31,29),art('healer-spring-bench','ridge-arrival-bench',56,30,3,1,{activity:'healer-rest'}),
  art('healer-spring-pine','ridge-arrival-pine',62,23,2,1),exit('healer-spring-court-return',4,28,'healercourt',76,34,'left'),exit('healer-spring-garden-return',39,4,'healerherbgarden',35,47,'up'),
 ],people:[]},
};
export const MOUNTAIN_HEALER_ACTORS={
 steward:{person:'courtsihamsteward',home:{map:'healerreception',x:12,y:13,dir:'left'}},
 visitor:{person:'courtbadrvisitor',home:{map:'healercourt',x:43,y:34,dir:'left'}},
 relative:{person:'courtmunaaccompanier',home:{map:'healerfamilyhouse',x:12,y:12,dir:'right'}},
};
export const MOUNTAIN_HEALER_STOPS={
 towel:{map:'healerreception',x:7,y:11,dir:'up'},
 waiting:{inside:{map:'healerquietroom',x:9,y:14,dir:'up'},shade:{map:'healercourt',x:41,y:30,dir:'up'}},
 placing:{inside:{map:'healerquietroom',x:11,y:13,dir:'left'},shade:{map:'healercourt',x:43,y:30,dir:'left'}},
 familyJoined:{map:'healerreception',x:20,y:16,dir:'right'},
};
