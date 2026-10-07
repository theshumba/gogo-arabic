const districtId='ancient_library:binders';
export const BINDERS_IDS=Object.fromEntries([['binderyard','binders-yard'],['paperlane','paper-lane'],['bindingworkshop','binding-workshop'],['paperstore','paper-store'],['dryingroom','drying-room'],['binderhome','binder-home']].map(([id,slug])=>[id,districtId+':'+slug]));
export const BINDERS_NAMES={binderyard:'The binders’ yard',paperlane:'The paper lane',bindingworkshop:'Farid’s binding workshop',paperstore:'Nasma’s paper store',dryingroom:'Muna’s drying room',binderhome:'Salwa’s home'};
export const BINDERS_ART=Object.fromEntries([['page',16,14],['cover',16,16],['needle',16,16],['scissors',16,16],['glue',12,12],['ink',12,12],['brush',16,16],['leather',24,16],['press',48,48],['ruler',24,8],['torn',32,24],['dry',32,24],['wet',32,24],['sentences',32,24],['flag',16,24],['knowledge',32,24],['row',32,24],['order',32,24],['binding',32,24],['rack',48,40],['rack-dry',48,40],['loose-book',32,24],['ordered-book',32,24],['bound-book',32,24],['reported-book',32,24],['vowel-board',48,40],['bookmark',16,12]].map(([id,w,h])=>['binder-'+id,{w,h,original:'scripts/build-binders-assets.py'}]));
const art=(id,asset,x,y,w=1,h=1,extra={})=>({id,kind:'native-art',asset,x,y,w,h,...extra});
const table=(id,x,y,extra={})=>({id,kind:'table',x,y,w:2,...extra});
const item=(id,asset,x,y,on,activity,extra={})=>({id,kind:'on-surface',asset,x,y,on,offset:0,activity,...extra});
const study=(id,x,y)=>[table('binder-notes-table:'+id,x,y),item('binder-notes:'+id,'journal',x,y,'binder-notes-table:'+id,'binders-study',{study:id,offset:8})];
const word=(id,asset,x,y,on,value)=>item(id,asset,x,y,on,'binders-word',{word:value});
const door=(id,x,y,to,ax,ay,dir='down')=>({id,kind:'doormat',x,y,solid:false,warp:{to,x:ax,y:ay,dir}});
const front=(id,x,y,to,ax,ay,big=false)=>art(id,big?'scholars-house-2story-a':'scholars-house-small',x,y,big?5:4,big?7:5,{doors:[{x:x+(big?2:1),y:y+(big?6:4),to,ax,ay,dir:'up'}]});
const inside=(id,w,h,objects,people=[])=>({name:BINDERS_NAMES[id],districtId,w,h,interior:true,floor:'wood',start:{x:Math.floor(w/2),y:h-3,dir:'up'},ground:Array(h).fill('.'.repeat(w)),objects,people});
function ground(w,h,paths){const a=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x<2||y<2||x>=w-2||y>=h-2?'B':'.'));for(const[x,y,ww,hh]of paths)for(let dy=0;dy<hh;dy++)for(let dx=0;dx<ww;dx++)a[y+dy][x+dx]='p';return a.map(r=>r.join(''));}
export const BINDERS_SPACES={
 binderyard:{name:BINDERS_NAMES.binderyard,districtId,w:52,h:42,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:26,y:29,dir:'up'},boundaryOpenings:[{x:31,y:0,w:4,h:6},{x:23,y:34,w:7,h:8},{x:0,y:25,w:6,h:7}],ground:ground(52,42,[[31,0,4,28],[23,16,6,26],[0,26,44,5],[8,21,35,4],[8,11,4,18],[39,21,4,9]]),objects:[
  {id:'catalogue-path',kind:'exit',x:32,y:3,solid:false,requires:['bindersPassed'],gateMessage:'Finish Farid’s Binders’ Lane word trial before entering the Catalogue.',warp:{to:'cataloguehall',x:22,y:23,dir:'up'}},
  front('binding-workshop-front',22,10,'bindingworkshop',12,15,true),front('paper-store-front',7,18,'paperstore',9,11),front('drying-room-front',39,18,'dryingroom',10,13),front('binder-home-front',8,7,'binderhome',10,13),
  art('yard-press','binder-press',25,23,3,3,{activity:'binders-intro'}),
  table('yard-book-table',21,25),item('yard-book','binder-loose-book',21,25,'yard-book-table','binders-intro'),
  ...study('binderyard',30,29),art('yard-work-bench','scholars-bench',20,29,2),
  ...[[5,9],[35,10],[44,33],[9,34]].map(([x,y],i)=>({id:'binder-yard-palm:'+i,kind:'palm',x,y,w:2})),
  {id:'library-entrance-return',kind:'exit',x:26,y:33,solid:false,warp:{to:'librarycourt',x:5,y:24,dir:'right'}},
  {id:'paper-lane-path',kind:'exit',x:3,y:28,solid:false,warp:{to:'paperlane',x:43,y:22,dir:'left'}},
 ],people:[{id:'rafiqapprentice',x:29,y:25,dir:'down',activity:'binders-intro'}]},
 paperlane:{name:BINDERS_NAMES.paperlane,districtId,w:48,h:34,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:40,y:22,dir:'left'},boundaryOpenings:[{x:42,y:19,w:6,h:7}],ground:ground(48,34,[[6,20,42,5],[11,14,5,10],[28,14,5,10]]),objects:[
  art('paper-drying-frame','binder-rack',11,14,3,3,{word:'safha',activity:'binders-word'}),
  art('vowel-board','binder-vowel-board',27,17,3,3,{activity:'binders-vowels'}),
  ...study('paperlane',33,24),art('lane-rest-bench','scholars-bench',21,26,2),
  table('lane-order-table',9,24),word('lane-order','binder-order',9,24,'lane-order-table','tartib'),
  ...[[5,9],[38,10],[6,27],[40,28]].map(([x,y],i)=>({id:'paper-lane-palm:'+i,kind:'palm',x,y,w:2})),
  {id:'binder-yard-return',kind:'exit',x:44,y:22,solid:false,warp:{to:'binderyard',x:5,y:28,dir:'right'}},
 ],people:[]},
 bindingworkshop:inside('bindingworkshop',24,18,[
  ...[2,17].map((x,i)=>({id:'binding-shelf:'+i,kind:'bookshelf',x,y:1,w:2})),
  art('binding-press','binder-press',10,6,3,3,{activity:'binders-bind'}),
  table('binding-book-table',4,8),item('binding-book','binder-loose-book',4,8,'binding-book-table','binders-bind'),
  table('binding-tool-table',17,8),word('binding-needle','binder-needle',17,8,'binding-tool-table','ibra'),
  ...study('bindingworkshop',4,13),door('workshop-exit',12,16,'binderyard',24,18),
 ],[{id:'faridbinder',x:14,y:8,dir:'left',activity:'binders-master'}]),
 paperstore:inside('paperstore',18,14,[
  ...[2,7,12].map((x,i)=>({id:'paper-store-shelf:'+i,kind:'bookshelf',x,y:1,w:2})),
  ...[3,11].flatMap((x,i)=>[table('paper-sort-table:'+i,x,6),item('paper-folios:'+i,i?'binder-ordered-book':'binder-loose-book',x,6,'paper-sort-table:'+i,'binders-sort')]),
  table('paper-material-table',11,10),word('paper-leather','binder-leather',11,10,'paper-material-table','jild'),
  ...study('paperstore',3,10),door('paper-store-exit',9,12,'binderyard',8,24),
 ],[{id:'nasmapaper',x:8,y:5,dir:'down',activity:'binders-sort'}]),
 dryingroom:inside('dryingroom',20,16,[
  {id:'drying-window',kind:'window',x:4,y:1},{id:'drying-shelf',kind:'bookshelf',x:14,y:1,w:2},
  art('drying-rack','binder-rack',10,6,3,3,{activity:'binders-dry'}),
  table('blotting-table',3,7),item('blotting-pages','binder-wet',3,7,'blotting-table','binders-dry'),
  ...study('dryingroom',3,12),door('drying-room-exit',10,14,'binderyard',40,24),
 ],[{id:'munadryer',x:14,y:8,dir:'left',activity:'binders-dry'}]),
 binderhome:inside('binderhome',20,16,[
  {id:'binder-home-window',kind:'window',x:3,y:1},{id:'binder-home-shelf',kind:'bookshelf',x:15,y:1,w:2},
  {id:'binder-home-bed',kind:'bed',x:3,y:4,w:2,h:3,word:'sarir'},
  {id:'binder-home-rug',kind:'rug',colour:'green',x:7,y:8,w:4,h:2,solid:false},
  table('bookmark-table',13,6),item('bookmark-paper','binder-bookmark',13,6,'bookmark-table','binders-bookmark'),
  ...study('binderhome',3,12),door('binder-home-exit',10,14,'binderyard',9,13),
 ],[{id:'salwabinder',x:15,y:8,dir:'left',activity:'binders-bookmark'}]),
};
