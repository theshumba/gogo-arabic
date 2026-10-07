const districtId='ancient_library:entrance';
export const LIBRARY_ARRIVAL_IDS={librarycourt:`${districtId}:entrance-court`};
export const LIBRARY_ARRIVAL_NAMES={librarycourt:'The Ancient Library entrance court'};
const table=(id,x,y)=>({id,kind:'table',x,y,w:2});
const item=(id,asset,x,y,on,activity,extra={})=>({id,kind:'on-surface',asset,x,y,on,offset:8,activity,...extra});
const ground=Array.from({length:38},(_,y)=>Array.from({length:48},(_,x)=>x<2||y<2||x>45||y>35?'B':x>=21&&x<=25&&y>=15||x>=10&&x<=36&&y>=22&&y<=26?'p':'.').join(''));
export const LIBRARY_ARRIVAL_SPACES={librarycourt:{name:LIBRARY_ARRIVAL_NAMES.librarycourt,districtId,w:48,h:38,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:19,y:26,dir:'up'},boundaryOpenings:[{x:21,y:33,w:5,h:5}],ground,objects:[
  {id:'library-front',kind:'native-art',asset:'scholars-house-2story-a',x:21,y:10,w:5,h:7,activity:'campaign-library-door',look:'The reading rooms beyond this court are still being built.'},
  {id:'library-east-shelf',kind:'bookshelf',x:31,y:20,w:2},
  table('welcome-desk',15,23),item('welcome-register','scholars-folio-closed',15,23,'welcome-desk','campaign-arrival'),
  table('arrival-books',30,24),item('arrival-book','scholars-book',30,24,'arrival-books','campaign-word',{word:'kitab'}),item('arrival-pen','scholars-pen',31,24,'arrival-books','campaign-word',{word:'qalam',offset:18}),
  {id:'library-bench',kind:'native-art',asset:'scholars-bench',x:12,y:19,w:2,h:1},
  ...[[9,17],[35,16],[9,30],[36,29]].map(([x,y],i)=>({id:`library-palm:${i}`,kind:'palm',x,y,w:2})),
  {id:'oasis-return',kind:'exit',x:23,y:31,solid:false,warp:{to:'libraryborder',x:24,y:7,dir:'down'}},
],people:[{id:'hudaregistrar',x:17,y:22,dir:'down',activity:'campaign-arrival'}]}};
