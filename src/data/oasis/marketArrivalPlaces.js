const districtId='desert_marketplace:arrival';
export const MARKET_ARRIVAL_NAMES={marketarrival:'Caravan arrival yard',marketcartroad:'Cart road',marketweighhouse:'Weigh house',marketorderdesk:'Order desk',marketcaravanserai:'Caravanserai',markettraderhome:'Trader’s home'};
export const MARKET_ARRIVAL_IDS=Object.fromEntries(['arrival-yard','cart-road','weigh-house','order-desk','caravanserai','trader-home'].map((slug,i)=>[Object.keys(MARKET_ARRIVAL_NAMES)[i],districtId+':'+slug]));
export const MARKET_ARRIVAL_ART=Object.fromEntries([
 ...['sort-mixed','sort-three','sort-ready','sort-dispatched','scales-empty','scales-loaded','scales-balanced'].map(id=>[id,80,48]),
 ...['request','parcel','scales','weight','trader','customer','recipient','warehouse','delivery','how-many','order-usama','order-kamal','receipt-blank','receipt-ready','route-note','mark-blue','mark-red'].map(id=>[id,32,24]),
 ...['rack-empty','rack-three','rack-five'].map(id=>[id,64,48]),
].map(([id,w,h])=>['market-'+id,{w,h,original:'scripts/build-market-arrival-assets.py'}]));
const art=(id,asset,x,y,w=1,h=1,extra={})=>({id,kind:'native-art',asset,x,y,w,h,...extra});
const table=(id,x,y,extra={})=>({id,kind:'table',x,y,w:2,look:'The work cards and small supplies have their own supported place.',...extra});
const item=(id,asset,x,y,on,activity,extra={})=>({id,kind:'on-surface',asset,x,y,on,offset:0,activity,...extra});
const study=(map,x,y)=>[table('market-study-table:'+map,x,y),item('market-study:'+map,'journal',x,y,'market-study-table:'+map,'market-study',{study:map})];
const door=(id,x,y,to,ax,ay)=>({id,kind:'doormat',x,y,solid:false,warp:{to,x:ax,y:ay,dir:'down'}});
const exit=(id,x,y,to,ax,ay,dir)=>({id,kind:'exit',x,y,solid:false,warp:{to,x:ax,y:ay,dir}});
const front=(id,x,y,to,ax,ay,big=false)=>art(id,big?'scholars-house-2story-a':'scholars-house-small',x,y,big?5:4,big?7:5,{look:MARKET_ARRIVAL_NAMES[to]+'. Use the doorway to enter.',doors:[{x:x+(big?2:1),y:y+(big?6:4),to,ax,ay,dir:'up'}]});
function ground(w,h,paths){const a=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x<2||y<2||x>=w-2||y>=h-2?'B':'.'));for(const[x,y,ww,hh]of paths)for(let dy=0;dy<hh;dy++)for(let dx=0;dx<ww;dx++)a[y+dy][x+dx]='p';return a.map(r=>r.join(''));}
const inside=(id,w,h,objects,people=[])=>({name:MARKET_ARRIVAL_NAMES[id],districtId,w,h,interior:true,floor:'wood',start:{x:Math.floor(w/2),y:h-8,dir:'up'},ground:Array(h).fill('.'.repeat(w)),objects,people});
export const MARKET_ARRIVAL_SPACES={
 marketarrival:{name:MARKET_ARRIVAL_NAMES.marketarrival,districtId,w:68,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:30,y:28,dir:'up'},boundaryOpenings:[{x:0,y:26,w:9,h:8},{x:59,y:26,w:9,h:8}],ground:ground(68,44,[[0,27,68,6],[20,14,5,20],[13,14,40,5],[22,21,23,12]]),objects:[
  front('market-weigh-front',16,7,'marketweighhouse',14,14,true),front('market-orders-front',44,8,'marketorderdesk',13,14,true),
  art('market-sorting-bench','market-sort-mixed',27,23,5,3,{activity:'market-sort'}),art('market-arrival-cart','caravan-cart',34,26,3,2,{look:'The covered cart waits beside the two sorting lanes. Checked consignments leave together.'}),
  ...study('marketarrival',20,30),art('market-shade-bench','scholars-bench',36,21,2,1,{look:'A shaded seat beside the sorting lanes.'}),
  ...[[8,10],[30,7],[56,13],[15,37],[50,37]].map(([x,y],i)=>({id:'market-arrival-palm:'+i,kind:'palm',x,y,w:2,look:'Palms frame the working road without blocking the carts.'})),
  exit('market-library-return',4,29,'librarymarketroad',55,29,'left'),exit('market-cart-path',61,29,'marketcartroad',7,29,'right'),
 ],people:[{id:'qasimdispatcher',x:32,y:28,dir:'left',activity:'market-dispatcher'}]},
 marketcartroad:{name:MARKET_ARRIVAL_NAMES.marketcartroad,districtId,w:64,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:26,y:28,dir:'up'},boundaryOpenings:[{x:0,y:26,w:9,h:8},{x:55,y:26,w:9,h:8}],ground:ground(64,44,[[0,27,64,6],[20,16,5,17],[37,15,5,18],[16,15,29,5]]),objects:[
  front('market-inn-front',16,8,'marketcaravanserai',15,15,true),front('market-home-front',38,9,'markettraderhome',13,14),
  art('market-rest-cart','caravan-cart',28,22,3,2,{look:'Salma keeps a second cart parked clear of the road. The destination marks belong to the order, not the cart.'}),
  ...study('marketcartroad',33,30),table('market-route-table',18,28),item('market-route-note','market-route-note',18,28,'market-route-table','market-discover'),
  ...[[8,12],[45,10],[53,25],[15,38]].map(([x,y],i)=>({id:'market-road-palm:'+i,kind:'palm',x,y,w:2,look:'Palms frame the working road without blocking the carts.'})),
  exit('market-yard-return',4,29,'marketarrival',59,29,'left'),
  {...exit('market-provision-path',58,29,'provisionsquare',7,29,'right'),requires:['marketArrivalPassed'],gateMessage:'Finish Qasim’s Caravan Market word trial, then follow this road to the Provision Lanes.'},
 ],people:[{id:'salmatrader',x:27,y:26,dir:'right',activity:'market-road'}]},
 marketweighhouse:inside('marketweighhouse',28,20,[
  {id:'market-weigh-window',kind:'window',x:21,y:1,look:'The high window lights the balance bench.'},art('market-scale-bench','market-scales-empty',9,7,5,3,{activity:'market-weigh'}),
  ...study('marketweighhouse',3,13),table('market-mark-table',21,12),item('market-personal-mark','market-mark-blue',21,12,'market-mark-table','market-mark'),
  door('market-weigh-return',14,15,'marketarrival',18,15),
 ],[{id:'imanweigher',x:15,y:11,dir:'left',activity:'market-weigh'}]),
 marketorderdesk:inside('marketorderdesk',26,20,[
  {id:'market-order-shelf',kind:'bookshelf',x:3,y:1,w:2,look:'Nawal keeps the previous request books on this shelf.'},table('market-order-table',10,7),item('market-order-book','market-receipt-blank',10,7,'market-order-table','market-talk'),
  ...study('marketorderdesk',3,13),table('market-reading-table',19,12),item('market-count-reading','market-request',19,12,'market-reading-table','market-reading'),
  door('market-orders-return',13,15,'marketarrival',46,16),
 ],[{id:'nawalscribe',x:13,y:9,dir:'left',activity:'market-talk'}]),
 marketcaravanserai:inside('marketcaravanserai',30,22,[
  {id:'market-inn-bed-west',kind:'bed',x:3,y:2,w:2,h:3,look:'Usama keeps a resting place ready for a traveller.'},{id:'market-inn-bed-east',kind:'bed',x:22,y:2,w:2,h:3,look:'The guest bed stays ready while the deliveries are checked.'},
  {id:'market-inn-window',kind:'window',x:23,y:1,look:'Light falls over Usama’s resting room.'},art('market-usama-rack','market-rack-empty',10,7,4,3,{activity:'market-order',order:'usama'}),
  {id:'market-inn-rug',kind:'rug',colour:'green',x:18,y:9,w:4,h:2,solid:false},table('market-inn-tea-table',22,12),item('market-inn-tea','jar',22,12,'market-inn-tea-table','market-order',{order:'usama'}),
  ...study('marketcaravanserai',3,14),door('market-inn-return',15,17,'marketcartroad',18,16),
 ],[{id:'usamahost',x:15,y:11,dir:'left',activity:'market-order',order:'usama'}]),
 markettraderhome:inside('markettraderhome',26,20,[
  {id:'market-home-bed',kind:'bed',x:19,y:3,w:2,h:3,look:'Kamal’s living space sits beside his parcel store.'},{id:'market-home-wardrobe',kind:'wardrobe',x:16,y:1,w:2,h:2,look:'Kamal keeps his clothes in the living corner, clear of the parcel rack.'}, {id:'market-home-rug',kind:'rug',colour:'blue',x:17,y:9,w:4,h:2,solid:false},
  {id:'market-home-window',kind:'window',x:20,y:1,look:'Kamal’s home looks over the cart road.'},art('market-kamal-rack','market-rack-empty',9,7,4,3,{activity:'market-order',order:'kamal'}),
  ...study('markettraderhome',3,13),door('market-home-return',13,15,'marketcartroad',39,15),
 ],[{id:'kamaltrader',x:14,y:11,dir:'left',activity:'market-order',order:'kamal'}]),
};
