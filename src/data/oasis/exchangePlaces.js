import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths as ground} from './nativePlaceTools.js';
const districtId='desert_marketplace:exchange';
export const EXCHANGE_NAMES={exchangeplaza:'Exchange Plaza',ledgerlane:'Ledger Lane',exchangehouse:'Exchange house',accountroom:'Account room',sharedcounter:'The shared counter',accountanthome:'Accountant’s home'};
export const EXCHANGE_IDS=Object.fromEntries(['exchange-plaza','ledger-lane','exchange-house','account-room','shared-counter','accountant-home'].map((s,i)=>[Object.keys(EXCHANGE_NAMES)[i],districtId+':'+s]));
export const EXCHANGE_ART=Object.fromEntries([
 ...['hisab','fatura','majmu','baqin','zaid','sir','naqd','umla','nuqud','num_12','num_16','num_20','adfa','ahsub','uraji','usahhih','note','marker-green','marker-blue'].map(id=>[id,32,24]),
 ...['order','bill-wrong','bill-correct','ledger-open','ledger-filed','money-waiting','money-paid'].map(id=>[id,80,48]),
].map(([id,w,h])=>['exchange-'+id,{w,h,original:'scripts/build-exchange-assets.py'}]));
const study=(map,x,y)=>[table('exchange-study-table:'+map,x,y),item('exchange-study:'+map,'journal',x,y,'exchange-study-table:'+map,'exchange-study',{study:map})];
const front=(id,x,y,to,ax=14,ay=13)=>art(id,'scholars-house-2story-a',x,y,5,7,{look:EXCHANGE_NAMES[to]+'. Use the doorway to enter.',doors:[{x:x+2,y:y+6,to,ax,ay,dir:'up'}]});
const inside=(id,objects,people)=>({name:EXCHANGE_NAMES[id],districtId,w:28,h:20,interior:true,floor:'wood',start:{x:14,y:13,dir:'up'},ground:Array(20).fill('.'.repeat(28)),objects,people});
export const EXCHANGE_SPACES={
 exchangeplaza:{name:EXCHANGE_NAMES.exchangeplaza,districtId,w:70,h:46,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:32,y:29,dir:'up'},boundaryOpenings:[{x:0,y:26,w:9,h:9},{x:61,y:26,w:9,h:9}],ground:ground(70,46,[[0,28,70,6],[14,15,43,20],[14,12,5,18],[49,12,5,18]]),objects:[
  front('exchange-order-front',13,8,'exchangehouse'),front('exchange-counter-front',48,8,'sharedcounter'),
  art('exchange-main-ledger','exchange-ledger-open',28,24,5,3,{activity:'exchange-plan',look:'An order card, copied bill and receipt slot share one supported ledger desk.'}),
  {id:'exchange-coin-shade',kind:'stall',asset:'souk-stall-red',x:20,y:22,w:3,h:2,look:'Cash examples stay on the covered work surface.'},item('exchange-coins','exchange-nuqud',20,23,'exchange-coin-shade','exchange-study',{study:'sharedcounter'}),
  {id:'exchange-price-shade',kind:'stall',asset:'souk-stall-green',x:42,y:22,w:3,h:2,look:'The unit-price card stays beside its cloth sample.'},item('exchange-price','exchange-sir',42,23,'exchange-price-shade','exchange-study',{study:'exchangehouse'}),
  ...study('exchangeplaza',24,32),art('exchange-seat','scholars-bench',37,19,2,1,{look:'A seat faces the account desk.'}),
  ...[[8,10],[32,7],[58,12],[12,38],[56,38]].map(([x,y],i)=>({id:'exchange-court-palm:'+i,kind:'palm',x,y,w:2,look:'The palms frame the counters and leave service access clear.'})),
  exit('exchange-makers-return',4,30,'craftlane',57,29,'left'),exit('exchange-ledger-path',65,30,'ledgerlane',7,29,'right'),
 ],people:[{id:'firasaccountkeeper',x:34,y:28,dir:'left',activity:'exchange-plan'}]},
 ledgerlane:{name:EXCHANGE_NAMES.ledgerlane,districtId,w:66,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:29,y:28,dir:'up'},boundaryOpenings:[{x:0,y:25,w:9,h:9}],ground:ground(66,44,[[0,27,52,6],[17,15,5,18],[42,15,5,18],[16,15,32,5]]),objects:[
  front('exchange-account-front',16,8,'accountroom'),front('exchange-home-front',41,8,'accountanthome'),
  ...study('ledgerlane',34,30),table('exchange-note-table',23,28),item('exchange-copy-note','exchange-note',23,28,'exchange-note-table','exchange-discover'),
  table('exchange-verb-table',27,24),item('exchange-verb-cards','exchange-uraji',27,24,'exchange-verb-table','exchange-reading'),
  ...[[8,12],[52,9],[56,25],[14,38]].map(([x,y],i)=>({id:'exchange-lane-palm:'+i,kind:'palm',x,y,w:2,look:'The lane keeps the original order and account rooms connected.'})),
  exit('exchange-court-return',4,29,'exchangeplaza',63,30,'left'),
 ],people:[{id:'zainabcardkeeper',x:30,y:27,dir:'left',activity:'exchange-reading'}]},
 exchangehouse:inside('exchangehouse',[
  art('exchange-original-order','exchange-order',9,8,5,3,{activity:'exchange-record',record:'order'}),
  {id:'exchange-house-shelf',kind:'storage-shelf',x:21,y:2,w:2,look:'Earlier receipts are filed above the floor.'},
  ...study('exchangehouse',3,13),table('exchange-cloth-table',22,12),item('exchange-cloth-sample','souk-cloth',22,12,'exchange-cloth-table','exchange-study',{study:'exchangehouse'}),
  door('exchange-house-return',14,15,'exchangeplaza',15,16),
 ],[{id:'adnanseller',x:15,y:12,dir:'left',activity:'exchange-record',record:'order'}]),
 accountroom:inside('accountroom',[
  art('exchange-copied-bill','exchange-bill-wrong',9,8,5,3,{activity:'exchange-account',record:'bill'}),
  {id:'exchange-account-window',kind:'window',x:21,y:1,look:'Light falls across the copied bill and correction line.'},
  ...study('accountroom',3,13),table('exchange-calculation-table',22,12),item('exchange-calculation','exchange-majmu',22,12,'exchange-calculation-table','exchange-study',{study:'exchangehouse'}),
  door('exchange-account-return',14,15,'ledgerlane',18,16),
 ],[{id:'mahirauditor',x:15,y:12,dir:'left',activity:'exchange-account',record:'bill'}]),
 sharedcounter:inside('sharedcounter',[
  art('exchange-payment-tray','exchange-money-waiting',9,8,5,3,{activity:'exchange-payment'}),
  {id:'exchange-payment-window',kind:'window',x:21,y:1,look:'The customer’s tray and trader’s till are separate supported places.'},
  ...study('sharedcounter',3,13),table('exchange-change-table',22,12),item('exchange-change-example','exchange-baqin',22,12,'exchange-change-table','exchange-study',{study:'accountroom'}),
  door('exchange-counter-return',14,15,'exchangeplaza',50,16),
 ],[{id:'halacashier',x:15,y:12,dir:'left',activity:'exchange-payment'}]),
 accountanthome:inside('accountanthome',[
  {id:'exchange-home-bed',kind:'bed',x:19,y:3,w:2,h:3,look:'The resting place is separate from the receipt desk.'},
  {id:'exchange-home-wardrobe',kind:'wardrobe',x:16,y:1,w:2,h:2,look:'Work clothes have their own cupboard.'},
  {id:'exchange-home-rug',kind:'rug',colour:'green',x:17,y:9,w:4,h:2,solid:false},
  table('exchange-personal-table',10,7),item('exchange-personal-marker','exchange-marker-green',10,7,'exchange-personal-table','exchange-personal'),
  ...study('accountanthome',3,13),door('exchange-home-return',14,15,'ledgerlane',43,16),
 ],[{id:'masudaccountant',x:13,y:10,dir:'left',activity:'exchange-personal'}]),
};
