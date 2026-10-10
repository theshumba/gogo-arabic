// Registered native places. Guarded shared loading and changed-plan story share these definitions.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
const district='bedouin_camp:departure';
export const BEDOUIN_DEPARTURE_NAMES={departurecircle:'The departure circle',packingroute:'The packing route',counciltent:'The council tent',maptent:'The map tent',caravanstore:'The caravan store',mountainroad:'The mountain road'};
export const BEDOUIN_DEPARTURE_IDS=Object.fromEntries(['departure-circle','packing-route','council-tent','map-tent','caravan-store','mountain-road'].map((slug,i)=>[Object.keys(BEDOUIN_DEPARTURE_NAMES)[i],district+':'+slug]));
export const BEDOUIN_DEPARTURE_CAST=[['azizacoordinator','Aziza','departure_aziza'],['muradcompanion','Murad','departure_murad'],['sufyanscholar','Sufyan','departure_sufyan'],['nuhaplanner','Nuha','departure_nuha'],['tamimstorekeeper','Tamim','departure_tamim'],['hafsatraveller','Hafsa','departure_hafsa']];
export const BEDOUIN_DEPARTURE_ART=Object.fromEntries([
 ['cliff',48,48],['council-frame',96,64],['destination-frame',96,64],['bundle-blue',24,16],['bundle-green',24,16],['held-blue',14,10],['held-green',14,10],['bread-reserve',28,16],
 ...['agreed','delayed','reported'].map(stage=>['council-frame-'+stage,96,64]),['bread-covered',28,16],['morning',32,24],['evening',32,24],['timeline',32,24],['plan-book',32,24],['folio-page',32,24],
 ...['plan-open','plan-agreed','plan-delayed','plan-reported','manifest-open','manifest-blue','manifest-green','manifest-loaded','manifest-reported','sequence-before','sequence-after','promise','yesterday','tomorrow','rest','personal'].map(id=>[id,32,24]),
].map(([id,w,h])=>['camp-departure-'+id,{w,h,original:'scripts/build-bedouin-departure-assets.py'}]));
const paths=(w,h,rects)=>nativePaths(w,h,rects).map(row=>row.replaceAll('p','='));
const person=(id,x,y,activity,dir='left')=>({id,x,y,dir,activity});
const study=(map,x,y)=>[table('departure-study-table:'+map,x,y),item('departure-study:'+map,'journal',x,y,'departure-study-table:'+map,'camp-departure-study',{study:map})];
const card=(id,x,y,asset,activity,extra={})=>[table(id+'-table',x,y),item(id+'-card','camp-departure-'+asset,x,y,id+'-table',activity,extra)];
const front=(id,asset,x,y,to)=>art(id,'camp-welcome-'+asset,x,y,5,5,{doors:[{x:x+2,y:y+4,to,ax:13,ay:18,dir:'up'}]});
const room=(id,floor,objects,people)=>({name:BEDOUIN_DEPARTURE_NAMES[id],districtId:district,w:28,h:22,interior:true,floor,nativeGroundLayers:true,start:{x:13,y:12,dir:'up'},ground:Array.from({length:22},(_,y)=>y<2||y===21?'#'.repeat(28):'#'+'.'.repeat(26)+'#'),objects,people});
// The two finite bundles begin on real benches and have separate receiving benches.
export const BEDOUIN_DEPARTURE_LOADS={
 blue:{id:'departure-blue-bundle',asset:'camp-departure-bundle-blue',source:{map:'packingroute',x:14,y:20,on:'departure-blue-packing-bench'},destination:{map:'packingroute',x:34,y:20,on:'departure-blue-receiving-bench'}},
 green:{id:'departure-green-bundle',asset:'camp-departure-bundle-green',source:{map:'packingroute',x:14,y:25,on:'departure-green-packing-bench'},destination:{map:'packingroute',x:34,y:25,on:'departure-green-receiving-bench'}},
};
export const BEDOUIN_DEPARTURE_COMPANION={person:'muradcompanion',home:{map:'packingroute',x:18,y:22,dir:'left'},meeting:{map:'packingroute',x:24,y:22,dir:'left'},report:{map:'packingroute',x:30,y:23,dir:'right'}};
export const BEDOUIN_DEPARTURE_GRIPS=Object.fromEntries(['down','left','right','up'].map(dir=>[dir,[0,1,2,3].map(frame=>({x:dir==='up'?-7:dir==='left'?-6:dir==='right'?8:1,y:5+(frame%2),layer:dir==='up'?'behind':'front',frame}))]));
const benches=Object.entries(BEDOUIN_DEPARTURE_LOADS).flatMap(([load,b])=>[
 table(b.source.on,b.source.x,b.source.y,'A tied bundle rests on the packing bench.'),
 {...table(b.destination.on,b.destination.x,b.destination.y,'A separate receiving bench is empty until this bundle arrives.'),activity:'camp-departure-receive',load},
 item(b.id,b.asset,b.source.x,b.source.y,b.source.on,'camp-departure-load',{load}),
]);
const cliff=(id,x,y,width)=>Array.from({length:width/3},(_,i)=>art(id+':'+i,'camp-departure-cliff',x+i*3,y,3,1));
export const BEDOUIN_DEPARTURE_SPACES={
 departurecircle:{name:BEDOUIN_DEPARTURE_NAMES.departurecircle,districtId:district,w:72,h:48,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:23,w:9,h:11},{x:63,y:23,w:9,h:11}],start:{x:33,y:29,dir:'up'},ground:paths(72,48,[[0,26,72,6],[11,13,45,5],[11,15,7,26],[47,15,8,26],[29,15,10,27],[11,37,43,5]]),objects:[
  front('departure-map-front','guest-front',11,8,'maptent'),front('departure-council-front','host-front',31,8,'counciltent'),front('departure-store-front','supply-front',48,8,'caravanstore'),
  {id:'departure-council-floor',kind:'sand-patch',x:27,y:24,w:14,h:10,ground:true,solid:false},
  art('departure-shared-council','camp-departure-council-frame',30,26,6,1,{activity:'camp-departure-plan',look:'Three contributions share one supported plan, with room for the people to gather below.'}),
  ...card('departure-decision',41,28,'plan-open','camp-departure-record'),...card('departure-promise',23,30,'promise','camp-departure-promise'),
  art('departure-circle-rest','camp-welcome-rest-bench',23,35,3,1,{activity:'camp-departure-rest'}),...study('departurecircle',47,37),
  exit('departure-stars-return',4,29,'watchground',64,28,'left'),exit('departure-packing-road',67,29,'packingroute',6,22,'right'),exit('departure-onward-path',34,40,'mountainroad',8,28,'down'),
 ],people:[person('azizacoordinator',34,28,'camp-departure-plan','down')]},
 packingroute:{name:BEDOUIN_DEPARTURE_NAMES.packingroute,districtId:district,w:56,h:40,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:16,w:10,h:13}],start:{x:17,y:24,dir:'up'},ground:paths(56,40,[[0,20,41,7],[11,16,10,17],[31,16,10,17],[18,29,23,5]]),objects:[
  art('departure-packing-shade','camp-welcome-shade-ready',10,17,9,1),art('departure-receiving-shade','camp-welcome-shade-ready',31,17,9,1),
  ...benches,...card('departure-load-manifest',28,20,'manifest-open','camp-departure-inspect'),
  ...card('departure-load-order',24,16,'sequence-before','camp-departure-load-plan'),art('departure-packing-rest','camp-welcome-rest-bench',25,30,3,1,{activity:'camp-departure-rest'}),
  ...study('packingroute',8,31),exit('departure-packing-return',4,22,'departurecircle',64,29,'left'),
 ],people:[person('muradcompanion',18,22,'camp-departure-companion')]},
 counciltent:room('counciltent','woven-red',[
  ...card('departure-council-account',9,8,'plan-open','camp-departure-report'),...card('departure-council-personal',8,13,'personal','camp-departure-personal'),
  ...card('departure-master-folio',16,8,'plan-book','camp-departure-folio'),...study('counciltent',20,15),door('departure-council-return',13,20,'departurecircle',33,14),
 ],[person('sufyanscholar',13,10,'camp-departure-report')]),
 maptent:room('maptent','woven-blue',[
  art('departure-destination-picture','camp-departure-destination-frame',8,8,6,1,{activity:'camp-departure-destination',look:'A supported fictional picture separates the remembered ridge landmarks from the onward destination. It gives no real navigation advice.'}),
  ...card('departure-route-order',16,8,'sequence-before','camp-departure-compare'),...card('departure-map-memory',8,13,'yesterday','camp-departure-return'),
  ...study('maptent',20,15),door('departure-map-return',13,20,'departurecircle',13,14),
 ],[person('nuhaplanner',13,11,'camp-departure-compare')]),
 caravanstore:room('caravanstore','woven-green',[
  ...card('departure-store-manifest',9,8,'manifest-open','camp-departure-store'),...card('departure-bread-reserve',16,8,'bread-covered','camp-departure-reserve'),
  ...card('departure-store-rest',8,13,'rest','camp-departure-return'),...study('caravanstore',20,15),door('departure-store-return',13,20,'departurecircle',50,14),
 ],[person('tamimstorekeeper',13,10,'camp-departure-store')]),
 mountainroad:{name:BEDOUIN_DEPARTURE_NAMES.mountainroad,districtId:district,w:72,h:48,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:24,w:11,h:10}],start:{x:30,y:29,dir:'up'},ground:paths(72,48,[[0,26,37,6],[28,20,8,12],[32,23,30,5]]),objects:[
  ...cliff('departure-road-north-edge',33,20,27),...cliff('departure-road-south-edge',39,33,21),
  ...card('departure-road-time',27,24,'tomorrow','camp-departure-time'),...card('departure-road-memory',34,30,'yesterday','camp-departure-retell'),
  art('departure-road-rest','camp-welcome-rest-bench',23,33,3,1,{activity:'camp-departure-rest'}),...study('mountainroad',12,32),
  art('departure-road-end','camp-departure-cliff',61,24,3,2,{look:'This source construction ends at the camp boundary. The Mountain Village connection is still unbuilt.'}),
  exit('departure-road-return',4,28,'departurecircle',34,37,'left'),
 ],people:[person('hafsatraveller',31,27,'camp-departure-retell')]},
};
