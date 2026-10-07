const districtId='desert_marketplace:provisions';
export const PROVISIONS_NAMES={provisionsquare:'Produce square',provisionbread:'Bread lane',provisiongrocer:'Grocer’s shop',provisiongrain:'Grain store',provisionkitchen:'The shared kitchen',provisionhome:'Provisioner’s home'};
export const PROVISIONS_IDS=Object.fromEntries(['produce-square','bread-lane','grocer-shop','grain-store','kitchen','provisioner-home'].map((s,i)=>[Object.keys(PROVISIONS_NAMES)[i],districtId+':'+s]));
export const PROVISIONS_ART=Object.fromEntries([
 ...['basal','jazar','tamatim','ruzz','adas','ful','batatis','milh','sukkar','zayt','kis','salla','matbakh','badil','mawjud','baqqal','note','list-lentils','list-potatoes'].map(id=>[id,32,24]),
 ...['plan-request','plan-lentils','plan-ready','plan-stocked','stock-grain','stock-grain-reserved','stock-grocer','stock-grocer-reserved','pantry-empty','pantry-stocked'].map(id=>[id,80,48]),
].map(([id,w,h])=>['provision-'+id,{w,h,original:'scripts/build-provisions-assets.py'}]));
const art=(id,asset,x,y,w=1,h=1,extra={})=>({id,kind:'native-art',asset,x,y,w,h,...extra});
const table=(id,x,y,extra={})=>({id,kind:'table',x,y,w:2,look:'The work cards and small supplies have a supported place.',...extra});
const item=(id,asset,x,y,on,activity,extra={})=>({id,kind:'on-surface',asset,x,y,on,offset:0,activity,...extra});
const study=(map,x,y)=>[table('provision-study-table:'+map,x,y),item('provision-study:'+map,'journal',x,y,'provision-study-table:'+map,'provision-study',{study:map})];
const door=(id,x,y,to,ax,ay)=>({id,kind:'doormat',x,y,solid:false,warp:{to,x:ax,y:ay,dir:'down'}});
const exit=(id,x,y,to,ax,ay,dir)=>({id,kind:'exit',x,y,solid:false,warp:{to,x:ax,y:ay,dir}});
const front=(id,x,y,to,ax,ay)=>art(id,'scholars-house-2story-a',x,y,5,7,{look:PROVISIONS_NAMES[to]+'. Use the doorway to enter.',doors:[{x:x+2,y:y+6,to,ax,ay,dir:'up'}]});
function ground(w,h,paths){const a=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x<2||y<2||x>=w-2||y>=h-2?'B':'.'));for(const[x,y,ww,hh]of paths)for(let dy=0;dy<hh;dy++)for(let dx=0;dx<ww;dx++)a[y+dy][x+dx]='p';return a.map(r=>r.join(''));}
const inside=(id,w,h,objects,people=[])=>({name:PROVISIONS_NAMES[id],districtId,w,h,interior:true,floor:'wood',start:{x:Math.floor(w/2),y:id==='provisionkitchen'?15:h-8,dir:'up'},ground:Array(h).fill('.'.repeat(w)),objects,people});
export const PROVISIONS_SPACES={
 provisionsquare:{name:PROVISIONS_NAMES.provisionsquare,districtId,w:68,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:31,y:30,dir:'up'},boundaryOpenings:[{x:0,y:25,w:9,h:9},{x:58,y:25,w:10,h:9}],ground:ground(68,44,[[0,27,68,6],[15,15,40,20],[15,12,5,10],[42,12,5,10]]),objects:[
  front('provision-grocer-front',14,7,'provisiongrocer',14,14),front('provision-grain-front',42,7,'provisiongrain',14,14),
  art('provision-plan-board','provision-plan-request',27,25,5,3,{activity:'provision-plan'}),
  {id:'provision-west-stall',kind:'stall',asset:'souk-stall-red',x:18,y:23,w:3,h:2,look:'Carrots and tomatoes are grouped on the covered produce counter.'},
  item('provision-carrot-display','provision-jazar',18,24,'provision-west-stall','provision-study',{study:'provisionsquare'}),
  {id:'provision-east-stall',kind:'stall',asset:'souk-stall-green',x:42,y:23,w:3,h:2,look:'The potato stock stays on a covered counter.'},item('provision-potato-display','provision-batatis',42,24,'provision-east-stall','provision-study',{study:'provisionsquare'}),
  ...study('provisionsquare',23,32),art('provision-shade-seat','scholars-bench',35,20,2,1,{look:'A shaded seat faces the shared stock plan.'}),
  ...[[8,10],[31,7],[55,12],[12,37],[52,37]].map(([x,y],i)=>({id:'provision-square-palm:'+i,kind:'palm',x,y,w:2,look:'The palms frame the working square and leave the lanes clear.'})),
  exit('provision-market-return',4,29,'marketcartroad',55,29,'left'),exit('provision-bread-path',61,29,'provisionbread',7,29,'right'),
 ],people:[{id:'ramiprovisioner',x:33,y:29,dir:'left',activity:'provision-plan'}]},
 provisionbread:{name:PROVISIONS_NAMES.provisionbread,districtId,w:64,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:29,y:28,dir:'up'},boundaryOpenings:[{x:0,y:25,w:9,h:9},{x:54,y:25,w:10,h:9}],ground:ground(64,44,[[0,27,64,6],[17,15,5,18],[38,15,5,18],[16,15,29,5]]),objects:[
  front('provision-kitchen-front',16,8,'provisionkitchen',15,16),front('provision-home-front',38,8,'provisionhome',13,14),
  table('provision-bread-table',27,25),item('provision-bread-loaf','bread',27,25,'provision-bread-table','provision-study',{study:'provisionbread'}),
  ...study('provisionbread',33,30),table('provision-note-table',23,28),item('provision-stock-note','provision-note',23,28,'provision-note-table','provision-discover'),
  ...[[8,12],[47,9],[53,25],[14,38]].map(([x,y],i)=>({id:'provision-lane-palm:'+i,kind:'palm',x,y,w:2,look:'The bread lane has clear doorways and shade.'})),
  exit('provision-square-return',4,29,'provisionsquare',59,29,'left'),
  {...exit('provision-makers-path',58,29,'makerscourt',7,29,'right'),requires:['provisionsPassed'],gateMessage:'Finish Rami’s Provision Lanes trial before continuing to the makers.'},
 ],people:[{id:'suhabaker',x:30,y:27,dir:'left',activity:'provision-bread'}]},
 provisiongrocer:inside('provisiongrocer',28,20,[
  art('provision-grocer-stock','provision-stock-grocer',9,8,5,3,{activity:'provision-stock',stock:'potatoes'}),
  {id:'provision-grocer-window',kind:'window',x:21,y:1,look:'Light falls across the supported stock bins.'},
  ...study('provisiongrocer',3,13),table('provision-grocer-jar-table',22,12),item('provision-grocer-oil','jar',22,12,'provision-grocer-jar-table','provision-study',{study:'provisiongrocer'}),
  door('provision-grocer-return',14,15,'provisionsquare',16,15),
 ],[{id:'bashirgrocer',x:15,y:12,dir:'left',activity:'provision-stock',stock:'potatoes'}]),
 provisiongrain:inside('provisiongrain',28,20,[
  art('provision-grain-stock','provision-stock-grain',9,8,5,3,{activity:'provision-stock',stock:'lentils'}),
  {id:'provision-grain-window',kind:'window',x:21,y:1,look:'A high window lights the grain counter.'},
  ...study('provisiongrain',3,13),table('provision-grain-study-table',22,12),item('provision-grain-labels','provision-list-lentils',22,12,'provision-grain-study-table','provision-reading'),
  door('provision-grain-return',14,15,'provisionsquare',44,15),
 ],[{id:'harungrainkeeper',x:15,y:12,dir:'left',activity:'provision-stock',stock:'lentils'}]),
 provisionkitchen:inside('provisionkitchen',30,22,[
  art('provision-kitchen-pantry','provision-pantry-empty',10,10,5,3,{activity:'provision-kitchen'}),
  {id:'provision-kitchen-oven',kind:'oven',x:3,y:2,w:2,h:3,look:'Sanaa’s oven belongs to the working kitchen. This story checks the pantry plan rather than cooking instructions.'},
  table('provision-kitchen-worktable',21,10),item('provision-kitchen-water','jar',21,10,'provision-kitchen-worktable','provision-kitchen'),
  ...study('provisionkitchen',3,14),door('provision-kitchen-return',15,17,'provisionbread',18,16),
 ],[{id:'sanaacook',x:15,y:14,dir:'left',activity:'provision-kitchen'}]),
 provisionhome:inside('provisionhome',26,20,[
  {id:'provision-home-bed',kind:'bed',x:19,y:3,w:2,h:3,look:'Rami’s resting place is separate from his working list.'},
  {id:'provision-home-wardrobe',kind:'wardrobe',x:16,y:1,w:2,h:2,look:'Rami keeps his clothes beside the bed.'},
  {id:'provision-home-rug',kind:'rug',colour:'green',x:17,y:9,w:4,h:2,solid:false},
  table('provision-personal-table',10,7),item('provision-personal-list','provision-list-lentils',10,7,'provision-personal-table','provision-personal'),
  ...study('provisionhome',3,13),door('provision-home-return',13,15,'provisionbread',40,16),
 ],[{id:'duhaplanner',x:13,y:10,dir:'left',activity:'provision-personal'}]),
};
