import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths as ground} from './nativePlaceTools.js';
const districtId='desert_marketplace:night_market';
export const EVENING_NAMES={eveningsquare:'Evening Square',lanternlane:'Lantern Lane',coffeeroom:'Coffee room',storyroom:'Story room',inncourt:'Inn court',guestroom:'Guest room'};
export const EVENING_IDS=Object.fromEntries(['evening-square','lantern-lane','coffee-room','story-room','inn-court','guest-room'].map((s,i)=>[Object.keys(EVENING_NAMES)[i],districtId+':'+s]));
export const EVENING_ART=Object.fromEntries([
 ...['mawid','liqa','duyuf','maqad','qahwa','fanus','hadi','sakhib','wasi','dayyiq','farigh','mashghul','munasib','saha','qaa','hudu','note','marker-green','marker-blue'].map(id=>[id,32,24]),
 ...['plan-open','plan-quiet','plan-done','coffee-one','story-four','story-two','court-four','court-zero'].map(id=>[id,80,48]),
 ...['seat-free','seat-claimed'].map(id=>[id,16,16]),['lantern-post',16,32],
].map(([id,w,h])=>['evening-'+id,{w,h,original:'scripts/build-evening-assets.py'}]));
const study=(map,x,y)=>[table('evening-study-table:'+map,x,y),item('evening-study:'+map,'journal',x,y,'evening-study-table:'+map,'evening-study',{study:map})];
const front=(id,x,y,to)=>art(id,'scholars-house-2story-a',x,y,5,7,{look:EVENING_NAMES[to]+'. Use its clear doorway.',doors:[{x:x+2,y:y+6,to,ax:14,ay:13,dir:'up'}]});
const post=(id,x,y)=>art(id,'evening-lantern-post',x,y,1,2,{look:'The lantern hangs from its fixed post.'});
const seats=(room,points)=>points.map(([x,y],i)=>art(`evening-seat:${room}:${i}`,'evening-seat-free',x,y,1,1,{look:'A supported meeting seat.',activity:'evening-room',room}));
const inside=(id,objects,people)=>({name:EVENING_NAMES[id],districtId,w:30,h:24,interior:true,floor:'wood',start:{x:14,y:13,dir:'up'},ground:Array(24).fill('.'.repeat(30)),objects,people});
export const EVENING_SEATS={coffeeroom:[[10,8],[13,8]],storyroom:[[10,8],[13,8],[10,13],[13,13]],inncourt:[[24,21],[27,21],[24,25],[27,25]]};
export const EVENING_SPACES={
 eveningsquare:{name:EVENING_NAMES.eveningsquare,districtId,w:72,h:46,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:26,w:9,h:9},{x:63,y:26,w:9,h:9}],start:{x:32,y:29,dir:'up'},ground:ground(72,46,[[0,28,72,6],[14,15,44,20],[14,12,5,18],[50,12,5,18]]),objects:[
  front('evening-coffee-front',13,8,'coffeeroom'),front('evening-story-front',49,8,'storyroom'),
  art('evening-plan-board','evening-plan-open',28,24,5,3,{activity:'evening-plan'}),...study('eveningsquare',23,32),
  ...[[21,21],[40,21],[20,34],[42,34]].map(([x,y],i)=>post('evening-square-post:'+i,x,y)),
  ...[[7,10],[32,7],[60,11],[11,38],[58,38]].map(([x,y],i)=>({id:'evening-square-palm:'+i,kind:'palm',x,y,w:2,look:'The palms leave the lantern court and doors clear.'})),
  exit('evening-exchange-return',4,30,'ledgerlane',60,29,'left'),exit('evening-lantern-path',67,30,'lanternlane',7,29,'right'),
 ],people:[{id:'safwanhost',x:34,y:28,dir:'left',activity:'evening-plan'}]},
 lanternlane:{name:EVENING_NAMES.lanternlane,districtId,w:66,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:25,w:9,h:9},{x:57,y:25,w:9,h:9}],start:{x:30,y:29,dir:'up'},ground:ground(66,44,[[0,27,66,6],[18,20,28,7]]),objects:[
  ...[[14,24],[25,24],[36,24],[48,24]].map(([x,y],i)=>post('evening-lane-post:'+i,x,y)),
  ...study('lanternlane',21,33),table('evening-alternative-table',30,25),item('evening-alternative-cards','evening-munasib',30,25,'evening-alternative-table','evening-reading'),
  table('evening-margin-table',42,33),item('evening-note','evening-note',42,33,'evening-margin-table','evening-discover'),
  ...[[8,12],[31,8],[54,13],[13,38]].map(([x,y],i)=>({id:'evening-lane-palm:'+i,kind:'palm',x,y,w:2,look:'A clear lane links the waiting guests and meeting rooms.'})),
  exit('evening-square-return',4,29,'eveningsquare',65,30,'left'),exit('evening-inn-path',61,29,'inncourt',7,29,'right'),
 ],people:[]},
 coffeeroom:inside('coffeeroom',[
  ...seats('coffeeroom',EVENING_SEATS.coffeeroom),art('evening-room-board:coffeeroom','evening-coffee-one',17,9,5,3,{activity:'evening-room',room:'coffeeroom'}),
  table('evening-coffee-table',10,11),item('evening-coffee-cup','evening-qahwa',10,11,'evening-coffee-table','evening-study',{study:'coffeeroom'}),
  ...study('coffeeroom',3,16),post('evening-coffee-post',25,3),door('evening-coffee-return',14,19,'eveningsquare',15,16),
 ],[{id:'maysunhost',x:23,y:13,dir:'left',activity:'evening-room',room:'coffeeroom'},{id:'nashitguest',x:10,y:9,dir:'down',activity:'evening-room',room:'coffeeroom'}]),
 storyroom:inside('storyroom',[
  ...seats('storyroom',EVENING_SEATS.storyroom),art('evening-room-board:storyroom','evening-story-four',17,9,5,3,{activity:'evening-room',room:'storyroom'}),
  table('evening-story-table',10,11),item('evening-story-book','scholars-book',10,11,'evening-story-table','evening-study',{study:'storyroom'}),
  ...study('storyroom',3,16),{id:'evening-story-shelf',kind:'bookshelf',x:19,y:2,w:2,h:2,look:'The reading books have a supported shelf.'},post('evening-story-post',25,3),door('evening-story-return',14,19,'eveningsquare',51,16),
 ],[{id:'razanhost',x:23,y:13,dir:'left',activity:'evening-room',room:'storyroom'}]),
 inncourt:{name:EVENING_NAMES.inncourt,districtId,w:68,h:46,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:25,w:9,h:9}],start:{x:32,y:26,dir:'up'},ground:ground(68,46,[[0,27,53,7],[18,16,29,20],[45,13,6,17]]),objects:[
  front('evening-guest-front',46,8,'guestroom'),...seats('inncourt',EVENING_SEATS.inncourt),
  art('evening-room-board:inncourt','evening-court-four',30,22,5,3,{activity:'evening-room',room:'inncourt'}),...study('inncourt',20,33),
  ...[[19,20],[30,18],[44,23],[44,35]].map(([x,y],i)=>post('evening-inn-post:'+i,x,y)),
  ...[[9,10],[31,7],[56,16],[14,39],[55,38]].map(([x,y],i)=>({id:'evening-inn-palm:'+i,kind:'palm',x,y,w:2,look:'The guests wait beside the service aisle; the meeting seats remain distinct.'})),
  exit('evening-lane-return',4,29,'lanternlane',59,29,'left'),
 ],people:[{id:'khawlaguest',x:35,y:28,dir:'left',activity:'evening-guest',group:'quiet'},{id:'walidguest',x:38,y:28,dir:'left',activity:'evening-guest',group:'quiet'},
  {id:'othmanguest',x:35,y:31,dir:'left',activity:'evening-guest',group:'larger'},{id:'fawziguest',x:38,y:31,dir:'left',activity:'evening-guest',group:'larger'},{id:'sundusguest',x:41,y:31,dir:'left',activity:'evening-guest',group:'larger'},{id:'hindguest',x:44,y:31,dir:'left',activity:'evening-guest',group:'larger'}]},
 guestroom:inside('guestroom',[
  {id:'evening-guest-bed',kind:'bed',x:21,y:3,w:2,h:3,look:'The lodging is separate from the public meetings.'},{id:'evening-guest-wardrobe',kind:'wardrobe',x:18,y:1,w:2,h:2,look:'A cupboard for the traveller’s belongings.'},
  table('evening-personal-table',10,8),item('evening-personal-note','evening-marker-green',10,8,'evening-personal-table','evening-personal'),
  ...study('guestroom',3,16),post('evening-guest-post',25,10),door('evening-guest-return',14,19,'inncourt',48,16),
 ],[]),
};
