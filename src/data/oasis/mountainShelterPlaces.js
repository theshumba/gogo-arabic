// Shared native workshop composition. Source studies only, pending owner/language review.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
const district='mountain_village:shelter';
export const MOUNTAIN_SHELTER_NAMES={sheltercourt:'Shelter Workshop',sheltercloth:'The cloth room',shelterrepair:'The repair bench house',shelterlane:'The quiet shelter lane',sheltercovered:'The covered courtyard',shelterstore:'The material store'};
export const MOUNTAIN_SHELTER_IDS=Object.fromEntries(Object.keys(MOUNTAIN_SHELTER_NAMES).map((id,i)=>[id,district+':'+['court','cloth','repair','lane','covered','store'][i]]));
export const MOUNTAIN_SHELTER_CAST=[['shelterbasimcoordinator','Basim','shelter_basim'],['shelterrahatclothmaker','Rahat','shelter_rahat'],['shelterimadcarpenter','Imad','shelter_imad'],['shelternuhastorekeeper','Nuha','shelter_nuha'],['sheltersamirestvisitor','Sami','shelter_sami'],['shelterranastopvisitor','Rana','shelter_rana']];
export const MOUNTAIN_SHELTER_ART=Object.fromEntries([
 ['cloth-front',128,112],['repair-front',144,112],['store-front',96,96],['court-frame',112,112],
 ['cloth-rack',64,64],['tool-board',64,64],['stock-rack',64,64],['quiet-bay-open',128,112],['quiet-bay-curtain',128,112],['quiet-bay-bench',128,112],['quiet-bay-ready',128,112],['dry-bay-open',128,112],['dry-bay-cover',128,112],['dry-bay-shelf',128,112],['dry-bay-ready',128,112],
 ['cloth-panels',32,24],['patch',24,20],['needle-reel',32,24],['boards',32,24],['fasteners',24,20],['tool-pair',32,24],['curtain-folded',32,24],['cover-folded',32,24],['bench-top',32,24],['shelf-top',32,24],
 ['requests-card',32,24],['stock-card',32,24],['old-card',32,24],['corrected-card',32,24],['promise-card',32,24],['work-card',32,24],['quiet-test',32,24],['dry-test',32,24],
 ['held-curtain',16,12],['held-cover',16,12],['held-bench-top',24,10],['held-shelf-top',24,10],
 ...['minshar','saqf','tathbit','raf','haml','rabt','fahs','ataba','sitar','wisada','battaniya','dif','dajij','khiyata','firash','jidar','qufl','fath','daf','aman','ikhtibar','sukun','tayya','hafa','matana','hasir'].map(id=>['word-'+id,32,24]),
].map(([id,w,h])=>['shelter-'+id,{w,h,original:'scripts/build-mountain-shelter-assets.py'}]));
export const SHELTER_HELD_GRIPS={down:{x:0,y:12,behind:false},left:{x:-6,y:10,behind:false},right:{x:6,y:10,behind:false},up:{x:8,y:11,behind:true}};
const person=(id,x,y,activity,dir='down')=>({id,x,y,dir,activity});
const paths=(w,h,r)=>nativePaths(w,h,r).map(row=>row.replaceAll('p','='));
const cards=(id,x,y,asset,activity,extra={})=>[table(id+'-table',x,y),item(id+'-card',asset,x,y,id+'-table',activity,extra)];
const study=(id,x,y)=>cards('shelter-study:'+id,x,y,'shelter-work-card','shelter-study',{study:id});
const cliff=(id,x,y,count)=>Array.from({length:count},(_,i)=>art(id+':'+i,'ridge-arrival-cliff',x+i*3,y,3,1));
const front=(id,asset,x,y,to,width,ax,ay)=>art(id,asset,x,y,width,3,{doors:[{x:x+Math.floor(width/2),y:y+2,to,ax,ay,dir:'up'}]});
const room=(id,w,h,objects,people)=>({name:MOUNTAIN_SHELTER_NAMES[id],districtId:district,w,h,interior:true,floor:'mountain-boards',nativeGroundLayers:true,start:{x:Math.floor(w/2),y:h-5,dir:'up'},ground:Array.from({length:h},(_,y)=>y<2||y===h-1?'#'.repeat(w):'#'+'.'.repeat(w-2)+'#'),objects,people});
export const MOUNTAIN_SHELTER_SPACES={
 sheltercourt:{name:MOUNTAIN_SHELTER_NAMES.sheltercourt,districtId:district,w:104,h:60,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:27,w:9,h:12},{x:95,y:27,w:9,h:12},{x:44,y:51,w:14,h:9}],start:{x:48,y:33,dir:'up'},ground:paths(104,60,[[0,29,104,7],[45,14,12,46],[19,28,15,18],[70,24,15,22]]),objects:[
  art('shelter-court-frame','shelter-court-frame',46,27,7,2,{activity:'shelter-frame',look:'A raised repair frame keeps the two jobs visible, with an open working aisle below it.'}),
  ...cards('shelter-court-requests',41,29,'shelter-requests-card','shelter-request-reading'),...cards('shelter-court-promise',55,29,'shelter-promise-card','shelter-promise-reading'),
  front('shelter-cloth-front','shelter-cloth-front',20,37,'sheltercloth',8,18,23),front('shelter-repair-front','shelter-repair-front',73,25,'shelterrepair',9,18,23),front('shelter-store-front','shelter-store-front',73,41,'shelterstore',6,16,21),
  ...cliff('shelter-court-upper-west',13,22,9),...cliff('shelter-court-upper-east',62,20,9),...cliff('shelter-court-lower-west',20,48,8),
  art('shelter-court-pine-west','ridge-arrival-pine',15,35,2,1),art('shelter-court-pine-east','ridge-arrival-pine',89,36,2,1),art('shelter-court-rest','ridge-arrival-bench',37,35,3,1,{activity:'shelter-rest'}),...study('sheltercourt',57,39),
  exit('shelter-court-weather-return',4,32,'weatherridge',95,32,'left'),exit('shelter-court-lane-path',99,32,'shelterlane',6,28,'right'),exit('shelter-court-covered-path',50,56,'sheltercovered',36,6,'down'),
 ],people:[person('shelterbasimcoordinator',49,29,'shelter-coordinator','left')]},
 sheltercloth:room('sheltercloth',36,28,[
  art('shelter-cloth-rack','shelter-cloth-rack',5,8,4,2),...cards('shelter-cloth-input',12,11,'shelter-cloth-panels','shelter-cloth-input'),...cards('shelter-cloth-patch',20,11,'shelter-patch','shelter-patch'),...cards('shelter-cloth-tools',27,9,'shelter-needle-reel','shelter-sewing-tools'),
  ...cards('shelter-cloth-curtain',12,17,'shelter-curtain-folded','shelter-curtain-output'),...cards('shelter-cloth-cover',20,17,'shelter-cover-folded','shelter-cover-output'),...study('sheltercloth',27,19),door('shelter-cloth-return',18,25,'sheltercourt',24,41),
 ],[person('shelterrahatclothmaker',17,14,'shelter-clothmaker','up')]),
 shelterrepair:room('shelterrepair',36,28,[
  art('shelter-repair-tool-board','shelter-tool-board',26,7,4,2),...cards('shelter-repair-boards',8,11,'shelter-boards','shelter-board-input'),...cards('shelter-repair-fasteners',16,11,'shelter-fasteners','shelter-fasteners'),...cards('shelter-repair-tools',25,12,'shelter-tool-pair','shelter-tools'),
  ...cards('shelter-repair-bench',8,18,'shelter-bench-top','shelter-bench-output'),...cards('shelter-repair-shelf',16,18,'shelter-shelf-top','shelter-shelf-output'),...study('shelterrepair',25,19),door('shelter-repair-return',18,25,'sheltercourt',77,29),
 ],[person('shelterimadcarpenter',14,15,'shelter-carpenter','up')]),
 shelterlane:{name:MOUNTAIN_SHELTER_NAMES.shelterlane,districtId:district,w:80,h:52,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:23,w:9,h:12},{x:34,y:43,w:12,h:9}],start:{x:39,y:30,dir:'up'},ground:paths(80,52,[[0,25,68,9],[35,21,10,31],[21,23,35,8]]),objects:[
  ...cliff('shelter-lane-upper',13,19,17),...cliff('shelter-lane-lower-west',13,38,7),...cliff('shelter-lane-lower-east',46,38,9),
  art('shelter-lane-bay','shelter-quiet-bay-open',34,25,8,2,{activity:'shelter-quiet-bay',look:'A curtain frame, low resting bench and clear doorway make a separate quiet alcove.'}),
  ...cards('shelter-lane-test',38,28,'shelter-quiet-test','shelter-quiet-test'),...cards('shelter-lane-request',29,30,'shelter-requests-card','shelter-quiet-request'),art('shelter-lane-rest','ridge-arrival-bench',23,34,3,1,{activity:'shelter-rest'}),...study('shelterlane',54,32),
  exit('shelter-lane-court-return',4,28,'sheltercourt',95,32,'left'),exit('shelter-lane-covered-path',39,48,'sheltercovered',64,28,'left'),
 ],people:[person('sheltersamirestvisitor',39,29,'shelter-restvisitor','left')]},
 sheltercovered:{name:MOUNTAIN_SHELTER_NAMES.sheltercovered,districtId:district,w:72,h:52,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:31,y:0,w:12,h:9},{x:63,y:23,w:9,h:12}],start:{x:36,y:30,dir:'left'},ground:paths(72,52,[[33,0,9,39],[17,25,55,9],[18,24,12,17]]),objects:[
  ...cliff('shelter-covered-west-edge',12,21,6),...cliff('shelter-covered-east-edge',45,21,6),
  art('shelter-covered-bay','shelter-dry-bay-open',31,26,8,2,{activity:'shelter-dry-bay',look:'A raised belongings shelf and a cover frame leave a clear approach to the dry stopping bay.'}),
  ...cards('shelter-covered-test',37,29,'shelter-dry-test','shelter-dry-test'),...cards('shelter-covered-request',26,30,'shelter-requests-card','shelter-dry-request'),art('shelter-covered-rest','ridge-arrival-bench',22,35,3,1,{activity:'shelter-rest'}),...study('sheltercovered',49,35),
  exit('shelter-covered-court-return',36,4,'sheltercourt',50,52,'up'),exit('shelter-covered-lane-return',68,28,'shelterlane',39,44,'up'),
 ],people:[person('shelterranastopvisitor',35,30,'shelter-stopvisitor','left')]},
 shelterstore:room('shelterstore',32,26,[
  art('shelter-store-rack','shelter-stock-rack',5,8,4,2),...cards('shelter-store-stock',11,9,'shelter-stock-card','shelter-stock-reading'),...cards('shelter-store-old',21,9,'shelter-old-card','shelter-old-assignment'),...cards('shelter-store-corrected',21,15,'shelter-corrected-card','shelter-corrected-assignment'),...study('shelterstore',8,18),door('shelter-store-return',16,23,'sheltercourt',76,45),
 ],[person('shelternuhastorekeeper',15,15,'shelter-storekeeper','up')]),
};
