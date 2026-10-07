const districtId='ancient_library:entrance';
export const LIBRARY_ARRIVAL_IDS=Object.fromEntries([['librarycourt','entrance-court'],['readerlane','reader-lane'],['librarywelcome','welcome-room'],['librarybookstall','bookstall'],['librarytearoom','tea-room'],['librarycourier','courier-desk']].map(([id,slug])=>[id,`${districtId}:${slug}`]));
export const LIBRARY_ARRIVAL_NAMES={librarycourt:'The Ancient Library entrance court',readerlane:'The reader lane',librarywelcome:'The welcome reading room',librarybookstall:'Basim’s bookstall',librarytearoom:'Rima’s tea room',librarycourier:'Adil’s courier desk'};
export const LIBRARY_ART=Object.fromEntries([['room',32,24],['chair',16,24],['letter',16,12],['reading',32,24],['writing',32,24],['tea',32,24],['this-book',32,24],['this-paper',32,24],['big',32,24],['small',32,24],['new',32,24],['old',32,24],['visitor-board',32,24],['visitor-board-ready',32,24],['visitor-board-done',32,24],['joining-board',48,32]].map(([id,w,h])=>[`library-${id}`,{w,h,original:'scripts/build-library-assets.py'}]));
const art=(id,asset,x,y,w=1,h=1,extra={})=>({id,kind:'native-art',asset,x,y,w,h,...extra});
const table=(id,x,y,extra={})=>({id,kind:'table',x,y,w:2,...extra});
const item=(id,asset,x,y,on,activity,extra={})=>({id,kind:'on-surface',asset,x,y,on,offset:asset.startsWith('library-')?0:8,activity,...extra});
const notes=(x,y,study)=>[table(`library-notes-table:${study}`,x,y),item(`library-notes:${study}`,'journal',x,y,`library-notes-table:${study}`,'library-study',{study})];
const word=(id,asset,x,y,on,value)=>item(id,asset,x,y,on,'library-word',{word:value,...(value==='qalam'?{offset:18}:{})});
const door=(id,x,y,to,ax,ay,dir='up')=>({id,kind:'doormat',x,y,solid:false,warp:{to,x:ax,y:ay,dir}});
const front=(id,x,y,to,ax,ay)=>art(id,'scholars-house-small',x,y,4,5,{doors:[{x:x+1,y:y+4,to,ax,ay,dir:'up'}]});
const inside=(id,w,h,objects,people=[])=>({name:LIBRARY_ARRIVAL_NAMES[id],districtId,w,h,interior:true,floor:'wood',start:{x:Math.floor(w/2),y:h-3,dir:'up'},ground:Array(h).fill('.'.repeat(w)),objects,people});
function ground(w,h,paths){const a=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x<2||y<2||x>=w-2||y>=h-2?'B':'.'));for(const[x,y,ww,hh]of paths)for(let dy=0;dy<hh;dy++)for(let dx=0;dx<ww;dx++)a[y+dy][x+dx]='p';return a.map(r=>r.join(''));}
const visitor=(id,x,y)=>({id,x,y,dir:'down',activity:'library-visitor'});
export const LIBRARY_ARRIVAL_SPACES={
 librarycourt:{name:LIBRARY_ARRIVAL_NAMES.librarycourt,districtId,w:48,h:38,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:19,y:26,dir:'up'},boundaryOpenings:[{x:0,y:21,w:6,h:7},{x:21,y:33,w:5,h:5},{x:43,y:21,w:5,h:7}],ground:ground(48,38,[[21,15,5,23],[0,22,48,5]]),objects:[
  art('library-front','scholars-house-2story-a',21,10,5,7,{doors:[{x:22,y:16,to:'librarywelcome',ax:10,ay:13,dir:'up'}]}),
  {id:'library-east-shelf',kind:'bookshelf',x:31,y:20,w:2},
  table('welcome-desk',15,23),item('welcome-register','scholars-folio-closed',15,23,'welcome-desk','campaign-arrival'),
  table('visitor-desk',27,20),item('visitor-register','library-visitor-board',27,20,'visitor-desk','library-register'),
  ...notes(12,20,'librarycourt'),
  table('arrival-books',30,24),word('arrival-book','scholars-book',30,24,'arrival-books','kitab'),word('arrival-pen','scholars-pen',31,24,'arrival-books','qalam'),
  art('library-bench','scholars-bench',12,19,2),
  ...[[9,17],[35,16],[9,30],[36,29]].map(([x,y],i)=>({id:`library-palm:${i}`,kind:'palm',x,y,w:2})),
  {id:'oasis-return',kind:'exit',x:23,y:31,solid:false,warp:{to:'libraryborder',x:24,y:7,dir:'down'}},
  {id:'binders-path',kind:'exit',x:3,y:24,solid:false,requires:['libraryEntrancePassed'],gateMessage:'Finish Huda’s entrance word trial before following the path to the binders’ yard.',warp:{to:'binderyard',x:26,y:29,dir:'up'}},
  {id:'reader-lane-path',kind:'exit',x:44,y:24,solid:false,warp:{to:'readerlane',x:8,y:24,dir:'right'}},
 ],people:[{id:'hudaregistrar',x:17,y:22,dir:'down',activity:'campaign-arrival'},visitor('leenreader',13,26),visitor('mazinwriter',28,26),visitor('rubavisitor',31,28)]},
 readerlane:{name:LIBRARY_ARRIVAL_NAMES.readerlane,districtId,w:72,h:42,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:8,y:24,dir:'right'},boundaryOpenings:[{x:0,y:21,w:6,h:7}],ground:ground(72,42,[[0,22,64,5],[12,23,4,10],[33,23,4,10],[54,23,4,10],[11,30,47,3]]),objects:[
  front('bookstall-front',12,19,'librarybookstall',8,11),front('tea-front',33,19,'librarytearoom',9,11),front('courier-front',54,19,'librarycourier',9,11),
  ...notes(18,28,'readerlane'),art('lane-chair','library-chair',16,28,1,1,{word:'kursi',activity:'library-word'}),
  art('lane-west-bench','scholars-bench',26,29,2),art('lane-east-bench','scholars-bench',46,29,2),
  table('lane-book-table',33,29),word('lane-book','scholars-book',33,29,'lane-book-table','kitab'),
  ...[[8,12],[23,12],[44,12],[64,12],[10,34],[58,34]].map(([x,y],i)=>({id:`lane-palm:${i}`,kind:'palm',x,y,w:2})),
  {id:'court-return',kind:'exit',x:2,y:24,solid:false,warp:{to:'librarycourt',x:42,y:24,dir:'left'}},
 ]},
 librarywelcome:inside('librarywelcome',20,16,[
  ...[2,8,15].map((x,i)=>({id:`reading-shelf:${i}`,kind:'bookshelf',x,y:1,w:2})),
  art('joined-word-board','library-joining-board',8,5,3,2,{solid:false,ground:true,activity:'library-joining'}),
  ...[3,13].flatMap((x,i)=>[table(`reading-table:${i}`,x,8,i===0?{activity:'library-room',visitor:'leenreader'}:{}),{...word(`reading-book:${i}`,'scholars-book',x,8,`reading-table:${i}`,'kitab'),...(i===0?{activity:'library-room',visitor:'leenreader'}:{})},art(`reading-chair:${i}`,'library-chair',x,10,1,1,{word:'kursi',activity:'library-word'})]),
  ...notes(3,12,'librarywelcome'),door('welcome-exit',10,14,'librarycourt',22,18,'down'),
 ],[visitor('leenreader',14,10)]),
 librarybookstall:inside('librarybookstall',16,14,[
  ...[2,7,12].map((x,i)=>({id:`bookstall-shelf:${i}`,kind:'bookshelf',x,y:1,w:2})),
  ...[['big',3,5],['small',10,5],['new',3,9],['old',10,9]].flatMap(([id,x,y])=>[table(`book-display:${id}`,x,y),word(`book-example:${id}`,`library-${id}`,x,y,`book-display:${id}`,{big:'kabir',small:'saghir',new:'jadid',old:'qadim'}[id])]),
  ...notes(7,7,'librarybookstall'),door('bookstall-exit',8,12,'readerlane',13,25,'down'),
 ],[{id:'basimbookseller',x:8,y:4,dir:'down',activity:'library-study',study:'librarybookstall'}]),
 librarytearoom:inside('librarytearoom',18,14,[
  {id:'tea-window',kind:'window',x:3,y:1},{id:'tea-shelf',kind:'bookshelf',x:13,y:1,w:2},
  {id:'tea-rug',kind:'rug',colour:'green',x:6,y:7,w:4,h:2,solid:false},
  table('tea-water-table',3,5),word('tea-water','jar',3,5,'tea-water-table','maa'),
  table('tea-reading-table',12,6,{activity:'library-room',visitor:'rubavisitor'}),{...word('tea-paper','scholars-paper',12,6,'tea-reading-table','waraqa'),activity:'library-room',visitor:'rubavisitor'},art('tea-chair','library-chair',12,8,1,1,{word:'kursi',activity:'library-word'}),
  ...notes(3,10,'librarytearoom'),door('tea-exit',9,12,'readerlane',34,25,'down'),
 ],[{id:'rimahost',x:5,y:5,dir:'left',activity:'library-study',study:'librarytearoom'},visitor('rubavisitor',13,8)]),
 librarycourier:inside('librarycourier',18,14,[
  {id:'courier-window',kind:'window',x:3,y:1},{id:'courier-shelf',kind:'bookshelf',x:13,y:1,w:2},
  table('courier-desk',4,5),word('courier-letter','library-letter',4,5,'courier-desk','risala'),word('courier-pen','scholars-pen',5,5,'courier-desk','qalam'),
  table('courier-writing-table',12,8,{activity:'library-room',visitor:'mazinwriter'}),{...word('courier-paper','scholars-paper',12,8,'courier-writing-table','waraqa'),activity:'library-room',visitor:'mazinwriter'},art('courier-chair','library-chair',12,10,1,1,{word:'kursi',activity:'library-word'}),
  ...notes(3,10,'librarycourier'),door('courier-exit',9,12,'readerlane',55,25,'down'),
 ],[{id:'adilcourier',x:7,y:5,dir:'left',activity:'library-study',study:'librarycourier'},visitor('mazinwriter',13,10)]),
};
LIBRARY_ARRIVAL_SPACES.readerlane.people=[];
