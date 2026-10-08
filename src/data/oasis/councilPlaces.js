import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths as ground} from './nativePlaceTools.js';
const districtId='desert_marketplace:agreement';
export const COUNCIL_NAMES={councilcourt:'Council court',traderoad:'Trade Road',councilroom:'Council room',contractroom:'Contract room',warehouse:'Council warehouse',farmlandroad:'Farmland Road'};
export const COUNCIL_IDS=Object.fromEntries(['council-court','trade-road','council-room','contract-room','warehouse','farmland-road'].map((s,i)=>[Object.keys(COUNCIL_NAMES)[i],districtId+':'+s]));
export const COUNCIL_ART=Object.fromEntries([
 ...['ittifaq','shart','ardOffer','qubul','rafd','naql','humula','araba','waqt','ghadan','masafa','miqdar','muwafaqa','sharik','note','marker-green','marker-blue'].map(id=>[id,32,24]),
 ...['plan-open','plan-first','plan-done','document-open','document-buyer','document-both','document-filed','kitchen-0','kitchen-2','kitchen-4','court-0','court-2'].map(id=>[id,80,48]),
 ...[0,2,4,6].map(n=>['stock-'+n,112,64]),...['cart-empty','cart-loaded','cart-bay'].map(id=>[id,64,48]),
].map(([id,w,h])=>['council-'+id,{w,h,original:'scripts/build-council-assets.py'}]));
const study=(map,x,y)=>[table('council-study-table:'+map,x,y),item('council-study:'+map,'journal',x,y,'council-study-table:'+map,'council-study',{study:map})];
const front=(id,x,y,to)=>art(id,'scholars-house-2story-a',x,y,5,7,{look:COUNCIL_NAMES[to]+'. Its service aisle and doorway remain clear.',doors:[{x:x+2,y:y+6,to,ax:14,ay:13,dir:'up'}]});
const inside=(id,objects,people)=>({name:COUNCIL_NAMES[id],districtId,w:30,h:24,interior:true,floor:'wood',start:{x:14,y:13,dir:'up'},ground:Array(24).fill('.'.repeat(30)),objects,people});
const palms=(prefix,points)=>points.map(([x,y],i)=>({id:prefix+':'+i,kind:'palm',x,y,w:2,look:'The palms shade the work edge and leave the trade aisle clear.'}));
export const COUNCIL_DELIVERY_OBJECTS={
 provisionkitchen:[art('council-kitchen-delivery','council-kitchen-0',17,14,5,3,{activity:'council-return',returnId:'kitchen',look:'A separate supported platform for the kitchen’s Council delivery.'})],
 inncourt:[art('council-court-delivery','council-court-0',49,27,5,3,{activity:'council-return',returnId:'court',look:'A separate supported platform for the inn court’s Council delivery.'})],
};
export const COUNCIL_SPACES={
 councilcourt:{name:COUNCIL_NAMES.councilcourt,districtId,w:72,h:46,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:26,w:9,h:9},{x:63,y:26,w:9,h:9}],start:{x:32,y:29,dir:'up'},ground:ground(72,46,[[0,28,72,6],[14,14,43,21]]),objects:[
  front('council-room-front',13,8,'councilroom'),front('council-contract-front',49,8,'contractroom'),
  art('council-main-plan','council-plan-open',28,24,5,3,{activity:'council-plan'}),...study('councilcourt',23,32),
  table('council-regional-table:councilcourt',42,32),item('council-regional:councilcourt','scholars-paper',42,32,'council-regional-table:councilcourt','council-regional',{study:'councilcourt'}),
  ...palms('council-court-palm',[[7,10],[33,7],[60,11],[11,38],[59,38]]),
  exit('council-evening-return',4,30,'inncourt',60,29,'left'),exit('council-trade-path',67,30,'traderoad',7,29,'right'),
 ],people:[{id:'sabircouncil',x:34,y:28,dir:'left',activity:'council-plan'}]},
 traderoad:{name:COUNCIL_NAMES.traderoad,districtId,w:68,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:25,w:9,h:9},{x:59,y:25,w:9,h:9}],start:{x:31,y:29,dir:'up'},ground:ground(68,44,[[0,27,68,6],[23,14,31,20]]),objects:[
  front('council-warehouse-front',47,8,'warehouse'),art('council-road-cart','council-cart-empty',28,22,4,3,{activity:'council-carrier'}),
  ...study('traderoad',21,33),...palms('council-road-palm',[[8,12],[29,8],[59,12],[12,38],[57,38]]),
  exit('council-court-return',4,29,'councilcourt',65,30,'left'),exit('council-farmland-path',63,29,'farmlandroad',7,29,'right'),
 ],people:[{id:'mazharcarrier',x:34,y:25,dir:'left',activity:'council-carrier'}]},
 councilroom:inside('councilroom',[
  table('council-offer-table',10,8),item('council-offer-cards','council-ardOffer',10,8,'council-offer-table','council-proposals'),
  ...study('councilroom',3,16),table('council-needs-table',19,8),item('council-needs-note','council-note',19,8,'council-needs-table','council-proposals'),
  door('council-room-return',14,19,'councilcourt',15,16),
 ],[{id:'fadilabuyer',x:10,y:11,dir:'down',activity:'council-buyer',order:'kitchen'},{id:'basirabuyer',x:21,y:11,dir:'down',activity:'council-buyer',order:'court'}]),
 contractroom:inside('contractroom',[
  art('council-written-record','council-document-open',10,8,5,3,{activity:'council-record'}),...study('contractroom',3,16),
  table('council-example-table',20,8),item('council-example-cards','council-shart',20,8,'council-example-table','council-reading'),
  table('council-personal-table',20,14),item('council-personal-note','council-marker-green',20,14,'council-personal-table','council-personal'),
  table('council-regional-table:contractroom',3,8),item('council-regional:contractroom','scholars-paper',3,8,'council-regional-table:contractroom','council-regional',{study:'contractroom'}),
  door('council-contract-return',14,19,'councilcourt',51,16),
 ],[{id:'rimscribe',x:16,y:11,dir:'left',activity:'council-record'}]),
 warehouse:inside('warehouse',[
  art('council-actual-stock','council-stock-6',3,4,7,4,{activity:'council-stock'}),art('council-loading-cart','council-cart-empty',17,8,4,3,{activity:'council-cart'}),
  ...study('warehouse',3,16),door('council-warehouse-return',14,19,'traderoad',49,16),
 ],[{id:'suhaylwarehouse',x:12,y:8,dir:'left',activity:'council-stock'}]),
 farmlandroad:{name:COUNCIL_NAMES.farmlandroad,districtId,w:66,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:25,w:9,h:9}],start:{x:30,y:29,dir:'up'},ground:ground(66,44,[[0,27,50,6],[28,12,6,20]]),objects:[
  ...study('farmlandroad',22,24),table('council-distance-table',37,24),item('council-distance-note','council-masafa',37,24,'council-distance-table','council-discover'),
  table('council-regional-table:farmlandroad',22,33),item('council-regional:farmlandroad','scholars-paper',22,33,'council-regional-table:farmlandroad','council-regional',{study:'farmlandroad'}),
  ...palms('council-farmland-palm',[[8,12],[29,8],[52,14],[13,38],[52,38]]),exit('council-trade-return',4,29,'traderoad',61,29,'left'),
 ],people:[]},
};
