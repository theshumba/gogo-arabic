// Source construction only until the account, learning and save journey is integrated.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
const district='bedouin_camp:stories';
export const BEDOUIN_STORIES_NAMES={storycircle:'The story circle',memorypath:'The memory path',storytellertent:'The storyteller’s tent',recordtent:'The record tent',storyguestshelter:'The witnesses’ shelter',quietstorytent:'The quiet tent'};
export const BEDOUIN_STORIES_IDS=Object.fromEntries(['story-circle','memory-path','storyteller-tent','record-tent','guest-shelter','quiet-tent'].map((slug,i)=>[Object.keys(BEDOUIN_STORIES_NAMES)[i],district+':'+slug]));
export const BEDOUIN_STORIES_CAST=[['yusrastoryteller','Yusra','stories_yusra'],['burhanrecorder','Burhan','stories_burhan'],['arwawitness','Arwa','stories_arwa'],['husamcirclehost','Husam','stories_husam'],['nabilareflector','Nabila','stories_nabila'],['safwanpathkeeper','Safwan','stories_safwan']];
export const BEDOUIN_STORIES_ART=Object.fromEntries([
 'account-storyteller','account-witness','shared-empty','shared-compared',
 ...['stripes','checks'].flatMap(variant=>['detail-'+variant,'shared-revised-'+variant,'shared-checked-'+variant,'shared-reported-'+variant]),
 'personal-first','personal-second',
].map(id=>['camp-stories-'+id,{w:32,h:24,original:'scripts/build-bedouin-stories-assets.py'}]));
const paths=(w,h,rects)=>nativePaths(w,h,rects).map(row=>row.replaceAll('p','='));
const person=(id,x,y,activity,dir='left')=>({id,x,y,dir,activity});
const study=(map,x,y)=>[table('stories-study-table:'+map,x,y),item('stories-study:'+map,'journal',x,y,'stories-study-table:'+map,'camp-stories-study',{study:map})];
const account=(id,x,y,activity,extra={})=>[table(id+'-table',x,y,'The account rests on a low wooden table.'),item(id+'-card','camp-stories-'+(extra.art||'shared-empty'),x,y,id+'-table',activity,extra)];
const front=(id,asset,x,y,to)=>art(id,'camp-welcome-'+asset,x,y,5,5,{look:'The cloth doorway opens onto the passing aisle.',doors:[{x:x+2,y:y+4,to,ax:13,ay:18,dir:'up'}]});
const edges=(id,trees,rocks)=>[...trees.map(([x,y],i)=>art(id+'-tree:'+i,'acacia',x,y,2,1)),...rocks.map(([x,y],i)=>art(id+'-rock:'+i,'caravan-border-rock',x,y,2,1))];
const room=(id,floor,objects,people)=>({name:BEDOUIN_STORIES_NAMES[id],districtId:district,w:28,h:22,interior:true,floor,nativeGroundLayers:true,start:{x:13,y:12,dir:'up'},ground:Array.from({length:22},(_,y)=>y<2||y===21?'#'.repeat(28):'#'+'.'.repeat(26)+'#'),objects,people});
export const BEDOUIN_STORIES_STATIONS={
 storyteller:{person:'yusrastoryteller',home:{map:'storytellertent',x:13,y:10,dir:'left'},meeting:{map:'storycircle',x:29,y:24,dir:'right'}},
 witness:{person:'arwawitness',home:{map:'storyguestshelter',x:13,y:10,dir:'right'},meeting:{map:'storycircle',x:37,y:24,dir:'left'}},
 recorder:{person:'burhanrecorder',home:{map:'recordtent',x:13,y:10,dir:'left'},work:{map:'storycircle',x:35,y:25,dir:'up'},report:{map:'storycircle',x:36,y:27,dir:'left'}},
};
export const BEDOUIN_STORIES_SPACES={
 storycircle:{name:BEDOUIN_STORIES_NAMES.storycircle,districtId:district,w:70,h:48,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:23,w:9,h:10},{x:61,y:23,w:9,h:10}],start:{x:33,y:27,dir:'up'},ground:paths(70,48,[[0,25,70,6],[8,12,48,4],[8,15,6,25],[46,15,8,25],[29,14,10,29],[9,37,47,5]]),objects:[
  front('stories-teller-front','host-front',8,8,'storytellertent'),front('stories-record-front','supply-front',46,8,'recordtent'),front('stories-guest-front','guest-front',8,32,'storyguestshelter'),front('stories-quiet-front','guest-front',47,32,'quietstorytent'),
  {id:'stories-circle-worn-sand',kind:'sand-patch',x:24,y:19,w:19,h:14,ground:true,solid:false},
  ...account('stories-shared-account',33,23,'camp-stories-record'),
  ...account('stories-teller-account',24,21,'camp-stories-compare',{side:'storyteller',art:'account-storyteller'}),...account('stories-witness-account',40,21,'camp-stories-compare',{side:'witness',art:'account-witness'}),
  ...study('storycircle',31,37),...edges('stories-circle',[[5,17],[58,17],[19,40],[43,41]],[[6,6],[26,7],[39,7],[60,7],[5,41],[61,41]]),
  exit('stories-weavers-return',4,27,'weaverscourt',63,27,'left'),exit('stories-memory-path',65,27,'memorypath',7,25,'right'),
 ],people:[person('husamcirclehost',32,31,'camp-stories-plan','up')]},
 memorypath:{name:BEDOUIN_STORIES_NAMES.memorypath,districtId:district,w:68,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:21,w:9,h:12}],start:{x:26,y:25,dir:'up'},ground:paths(68,44,[[0,23,55,6],[23,13,8,23],[11,32,40,5]]),objects:[
  art('stories-path-bench','camp-welcome-rest-bench',33,26,3,1,{activity:'camp-stories-rest',look:'The bench has room to sit beside the remembered account.'}),
  ...account('stories-overlooked-detail',25,17,'camp-stories-discovery',{art:'detail-stripes'}),
  ...study('memorypath',42,33),...edges('stories-path',[[16,14],[40,13],[53,29]],[[8,10],[23,8],[44,8],[56,12],[8,38],[29,39],[54,38]]),
  exit('stories-memory-return',4,25,'storycircle',62,27,'left'),
 ],people:[person('safwanpathkeeper',26,20,'camp-stories-discovery','up')]},
 storytellertent:room('storytellertent','woven-red',[
  {id:'stories-teller-mat',kind:'rug',x:5,y:5,w:6,h:3,colour:'red',ground:true,solid:false},
  art('stories-teller-bench','camp-welcome-rest-bench',6,6,3,1,{activity:'camp-stories-rest'}),
  ...account('stories-teller-home',9,8,'camp-stories-listen',{side:'storyteller',art:'account-storyteller'}),...study('storytellertent',20,15),door('stories-teller-return',13,20,'storycircle',10,14),
 ],[person('yusrastoryteller',13,10,'camp-stories-listen')]),
 recordtent:room('recordtent','woven-blue',[
  ...account('stories-record-home',9,8,'camp-stories-correct'),...account('stories-personal-account',8,13,'camp-stories-personal',{art:'personal-first'}),
  ...study('recordtent',20,15),door('stories-record-return',13,20,'storycircle',48,14),
 ],[person('burhanrecorder',13,10,'camp-stories-correct')]),
 storyguestshelter:room('storyguestshelter','woven-red',[
  {id:'stories-witness-mat',kind:'rug',x:17,y:5,w:6,h:3,colour:'green',ground:true,solid:false},
  art('stories-witness-bench','camp-welcome-rest-bench',17,6,3,1,{activity:'camp-stories-rest'}),
  ...account('stories-witness-home',9,8,'camp-stories-clarify',{side:'witness',art:'account-witness'}),...study('storyguestshelter',20,15),door('stories-witness-return',13,20,'storycircle',10,38),
 ],[person('arwawitness',13,10,'camp-stories-clarify','right')]),
 quietstorytent:room('quietstorytent','woven-green',[
  art('stories-quiet-bench','camp-welcome-rest-bench',6,6,3,1,{activity:'camp-stories-rest'}),
  ...account('stories-remembered-account',8,11,'camp-stories-return'),...study('quietstorytent',20,15),door('stories-quiet-return',13,20,'storycircle',49,38),
 ],[person('nabilareflector',13,10,'camp-stories-return')]),
};
