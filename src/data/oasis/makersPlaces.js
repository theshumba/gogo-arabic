const districtId='desert_marketplace:crafts';
export const MAKERS_NAMES={makerscourt:'Makers’ Court',craftlane:'Workshop lane',makerspottery:'Pottery workshop',makersmetal:'Metalwork shop',makerstextiles:'Textile room',makershome:'Maker’s home'};
export const MAKERS_IDS=Object.fromEntries(['makers-court','workshop-lane','pottery','metalwork','textiles','maker-home'].map((s,i)=>[Object.keys(MAKERS_NAMES)[i],districtId+':'+s]));
export const MAKERS_ART=Object.fromEntries([
 ...['sani','warsha','adah','mitraqa','tin','hadid','khashab','miqbad','mismar','shaqq','thuqb','ruqaa','islah','qita','maksur','madda','note','sample-clay','sample-cloth'].map(id=>[id,32,24]),
 ...['queue-broken','queue-agreed','queue-done',...['pottery','metal','textiles'].flatMap(id=>[id+'-broken',id+'-done'])].map(id=>[id,80,48]),
 ...['pottery','metal','textiles'].map(id=>[id+'-working',160,48,2]),
].map(([id,w,h,frames])=>['makers-'+id,{w,h,...(frames?{frames}:{}),original:'scripts/build-makers-assets.py'}]));
const art=(id,asset,x,y,w=1,h=1,extra={})=>({id,kind:'native-art',asset,x,y,w,h,...extra});
const table=(id,x,y)=>({id,kind:'table',x,y,w:2,look:'The material samples and request cards have a supported place.'});
const item=(id,asset,x,y,on,activity,extra={})=>({id,kind:'on-surface',asset,x,y,on,offset:0,activity,...extra});
const study=(map,x,y)=>[table('makers-study-table:'+map,x,y),item('makers-study:'+map,'journal',x,y,'makers-study-table:'+map,'makers-study',{study:map})];
const door=(id,x,y,to,ax,ay)=>({id,kind:'doormat',x,y,solid:false,warp:{to,x:ax,y:ay,dir:'down'}});
const exit=(id,x,y,to,ax,ay,dir,extra={})=>({id,kind:'exit',x,y,solid:false,warp:{to,x:ax,y:ay,dir},...extra});
const front=(id,x,y,to,ax,ay)=>art(id,'scholars-house-2story-a',x,y,5,7,{look:MAKERS_NAMES[to]+'. Use the doorway to enter.',doors:[{x:x+2,y:y+6,to,ax,ay,dir:'up'}]});
function ground(w,h,paths){const a=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x<2||y<2||x>=w-2||y>=h-2?'B':'.'));for(const[x,y,ww,hh]of paths)for(let dy=0;dy<hh;dy++)for(let dx=0;dx<ww;dx++)a[y+dy][x+dx]='p';return a.map(r=>r.join(''));}
const inside=(id,w,h,objects,people=[])=>({name:MAKERS_NAMES[id],districtId,w,h,interior:true,floor:'wood',start:{x:Math.floor(w/2),y:h-6,dir:'up'},ground:Array(h).fill('.'.repeat(w)),objects,people});
export const MAKERS_SPACES={
 makerscourt:{name:MAKERS_NAMES.makerscourt,districtId,w:68,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:31,y:30,dir:'up'},boundaryOpenings:[{x:0,y:25,w:9,h:9},{x:58,y:25,w:10,h:9}],ground:ground(68,44,[[0,27,68,6],[15,15,40,20],[15,12,5,10],[42,12,5,10]]),objects:[
  front('makers-pottery-front',14,7,'makerspottery',14,14),front('makers-metal-front',42,7,'makersmetal',14,14),
  art('makers-repair-queue','makers-queue-broken',27,25,5,3,{activity:'makers-plan',look:'Nabil’s queue shows illustrated repair cards. The actual practice pieces stay at the makers’ benches.'}),
  {id:'makers-west-shade',kind:'stall',asset:'souk-stall-red',x:18,y:23,w:3,h:2,look:'The covered bench groups clay and handle samples.'},item('makers-clay-display','makers-tin',18,24,'makers-west-shade','makers-study',{study:'makerspottery'}),
  {id:'makers-east-shade',kind:'stall',asset:'souk-stall-green',x:42,y:23,w:3,h:2,look:'The covered bench keeps metal tools on its work surface.'},item('makers-hammer-display','makers-mitraqa',42,24,'makers-east-shade','makers-study',{study:'makersmetal'}),
  ...study('makerscourt',23,32),art('makers-shade-seat','scholars-bench',35,20,2,1,{look:'A shaded seat faces the repair queue.'}),
  ...[[8,10],[31,7],[55,12],[12,37],[52,37]].map(([x,y],i)=>({id:'makers-court-palm:'+i,kind:'palm',x,y,w:2,look:'The palms frame the work and leave the lane clear.'})),
  exit('makers-provision-return',4,29,'provisionbread',56,29,'left'),exit('makers-workshop-path',61,29,'craftlane',7,29,'right'),
 ],people:[{id:'nabilrepairkeeper',x:33,y:29,dir:'left',activity:'makers-plan'}]},
 craftlane:{name:MAKERS_NAMES.craftlane,districtId,w:64,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:29,y:28,dir:'up'},boundaryOpenings:[{x:0,y:25,w:9,h:9},{x:54,y:25,w:10,h:9}],ground:ground(64,44,[[0,27,64,6],[17,15,5,18],[38,15,5,18],[16,15,29,5]]),objects:[
  front('makers-textile-front',16,8,'makerstextiles',14,14),front('makers-home-front',38,8,'makershome',13,14),
  ...study('craftlane',33,30),table('makers-note-table',23,28),item('makers-repair-note','makers-note',23,28,'makers-note-table','makers-discover'),
  table('makers-reading-table',27,24),item('makers-reading-cards','makers-qita',27,24,'makers-reading-table','makers-reading'),
  ...[[8,12],[47,9],[53,25],[14,38]].map(([x,y],i)=>({id:'makers-lane-palm:'+i,kind:'palm',x,y,w:2,look:'The workshop lane leaves every doorway clear.'})),
  exit('makers-court-return',4,29,'makerscourt',59,29,'left'),
  {...exit('makers-exchange-path',59,29,'exchangeplaza',7,30,'right'),requires:['makersPassed'],gateMessage:'Finish Nabil’s Craft Streets trial before continuing to the Exchange.'},
 ],people:[{id:'lutficardkeeper',x:30,y:27,dir:'left',activity:'makers-reading'}]},
 makerspottery:inside('makerspottery',28,20,[
  art('makers-pottery-bench','makers-pottery-broken',9,8,5,3,{activity:'makers-work',job:'pottery'}),
  {id:'makers-pottery-window',kind:'window',x:21,y:1,look:'Light falls across the supported clay workbench.'},
  ...study('makerspottery',3,13),table('makers-pottery-jar-table',22,12),item('makers-pottery-jar','jar',22,12,'makers-pottery-jar-table','makers-study',{study:'makerspottery'}),
  door('makers-pottery-return',14,15,'makerscourt',16,15),
 ],[{id:'salmapotter',x:15,y:12,dir:'left',activity:'makers-work',job:'pottery'}]),
 makersmetal:inside('makersmetal',28,20,[
  art('makers-metal-bench','makers-metal-broken',9,8,5,3,{activity:'makers-work',job:'metal'}),
  {id:'makers-metal-window',kind:'window',x:21,y:1,look:'A high window lights the supported metal bench.'},
  ...study('makersmetal',3,13),table('makers-metal-wood-table',22,12),item('makers-metal-wood','makers-khashab',22,12,'makers-metal-wood-table','makers-study',{study:'craftlane'}),
  door('makers-metal-return',14,15,'makerscourt',44,15),
 ],[{id:'idrismetalworker',x:15,y:12,dir:'left',activity:'makers-work',job:'metal'}]),
 makerstextiles:inside('makerstextiles',28,20,[
  art('makers-textiles-bench','makers-textiles-broken',9,8,5,3,{activity:'makers-work',job:'textiles'}),
  {id:'makers-textile-window',kind:'window',x:21,y:1,look:'Light falls across the supported cloth and thread.'},
  ...study('makerstextiles',3,13),table('makers-textile-sample-table',22,12),item('makers-textile-sample','makers-sample-cloth',22,12,'makers-textile-sample-table','makers-study',{study:'makerstextiles'}),
  door('makers-textiles-return',14,15,'craftlane',18,16),
 ],[{id:'hudamender',x:15,y:12,dir:'left',activity:'makers-work',job:'textiles'}]),
 makershome:inside('makershome',26,20,[
  {id:'makers-home-bed',kind:'bed',x:19,y:3,w:2,h:3,look:'The maker’s resting place is separate from the workbench.'},
  {id:'makers-home-wardrobe',kind:'wardrobe',x:16,y:1,w:2,h:2,look:'Work clothes are stored beside the bed.'},
  {id:'makers-home-rug',kind:'rug',colour:'green',x:17,y:9,w:4,h:2,solid:false},
  table('makers-personal-table',10,7),item('makers-personal-sample','makers-sample-clay',10,7,'makers-personal-table','makers-personal'),
  ...study('makershome',3,13),door('makers-home-return',13,15,'craftlane',40,16),
 ],[{id:'rimasamplekeeper',x:13,y:10,dir:'left',activity:'makers-personal'}]),
};
