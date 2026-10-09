// Isolated native construction. Registration follows inspected source scenes and work.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
const district='bedouin_camp:stars';
export const BEDOUIN_STARS_NAMES={watchground:'The watch ground',ridgeroute:'The ridge route',observationshelter:'The observation shelter',charttent:'The chart tent',travellerstop:'The traveller stop',guidetent:'The guide tent'};
export const BEDOUIN_STARS_IDS=Object.fromEntries(['watch-ground','ridge-route','observation-shelter','chart-tent','traveller-stop','guide-tent'].map((slug,i)=>[Object.keys(BEDOUIN_STARS_NAMES)[i],district+':'+slug]));
export const BEDOUIN_STARS_CAST=[['nafisasurveyor','Nafisa','stars_nafisa'],['mahdiguide','Mahdi','stars_mahdi'],['sihamchartkeeper','Siham','stars_siham'],['nawfaltraveller','Nawfal','stars_nawfal'],['lamisobserver','Lamis','stars_lamis'],['khalidaresthost','Khalida','stars_khalida']];
export const BEDOUIN_STARS_ART=Object.fromEntries([
 ['ridge-face',32,48],['hill',48,32],['slope',64,48],['horizon-frame',96,64],
 ['sky-pattern',32,24],['route-empty',32,24],
 ...['outward','return'].flatMap(route=>['proposed','corrected','reported'].map(stage=>['route-'+stage+'-'+route,32,24])),
 ['observation-hill',32,24],['observation-slope',32,24],['observation-valley',32,24],['personal-view',32,24],['personal-horizon',32,24],['personal-peak',32,24],
].map(([id,w,h])=>['camp-stars-'+id,{w,h,original:'scripts/build-bedouin-stars-assets.py'}]));
const paths=(w,h,rects)=>nativePaths(w,h,rects).map(row=>row.replaceAll('p','='));
const person=(id,x,y,activity,dir='left')=>({id,x,y,dir,activity});
const study=(map,x,y)=>[table('stars-study-table:'+map,x,y),item('stars-study:'+map,'journal',x,y,'stars-study-table:'+map,'camp-stars-study',{study:map})];
const card=(id,x,y,asset,activity,extra={})=>[table(id+'-table',x,y),item(id+'-card','camp-stars-'+asset,x,y,id+'-table',activity,extra)];
const front=(id,asset,x,y,to)=>art(id,'camp-welcome-'+asset,x,y,5,5,{doors:[{x:x+2,y:y+4,to,ax:13,ay:18,dir:'up'}]});
const room=(id,floor,objects,people)=>({name:BEDOUIN_STARS_NAMES[id],districtId:district,w:28,h:22,interior:true,floor,nativeGroundLayers:true,start:{x:13,y:12,dir:'up'},ground:Array.from({length:22},(_,y)=>y<2||y===21?'#'.repeat(28):'#'+'.'.repeat(26)+'#'),objects,people});
const ridge=(id,x,y,w)=>Array.from({length:w/2},(_,i)=>art(id+':'+i,'camp-stars-ridge-face',x+i*2,y,2,1));
export const BEDOUIN_STARS_STOPS={
 hill:{id:'stars-hill-stop',map:'ridgeroute',x:18,y:35,dir:'up',landmark:'stars-ridge-hill',relation:'north'},
 slope:{id:'stars-slope-stop',map:'ridgeroute',x:38,y:26,dir:'right',landmark:'stars-ridge-slope',relation:'east'},
 valley:{id:'stars-valley-stop',map:'ridgeroute',x:61,y:24,dir:'right',landmark:'stars-valley-view',relation:'east'},
};
export const BEDOUIN_STARS_ROUTES={outward:['hill','slope','valley'],return:['valley','slope','hill']};
export const BEDOUIN_STARS_GUIDE={person:'mahdiguide',home:{map:'guidetent',x:13,y:10,dir:'left'},meeting:{map:'watchground',x:35,y:26,dir:'left'},ridgeEntry:{map:'ridgeroute',x:12,y:40,dir:'up'},report:{map:'watchground',x:35,y:28,dir:'left'}};
const ridgeGround=paths(76,52,[[0,38,24,6],[15,29,7,13],[18,32,25,5],[35,21,7,15],[38,23,23,6],[55,11,7,18],[58,13,18,6]]).map((row,y)=>y>=5&&y<=10?row.slice(0,55)+'#'.repeat(19)+row.slice(74):y>=19&&y<=31?row.slice(0,62)+'#'.repeat(12)+row.slice(74):row);
export const BEDOUIN_STARS_SPACES={
 watchground:{name:BEDOUIN_STARS_NAMES.watchground,districtId:district,w:72,h:48,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:23,w:9,h:11},{x:63,y:23,w:9,h:11}],start:{x:33,y:28,dir:'up'},ground:paths(72,48,[[0,25,72,6],[10,12,46,4],[10,14,6,28],[47,14,8,28],[27,16,14,23],[10,37,43,5]]),objects:[
  front('stars-observation-front','guest-front',9,8,'observationshelter'),front('stars-chart-front','supply-front',47,8,'charttent'),front('stars-guide-front','host-front',10,32,'guidetent'),
  ...ridge('stars-watch-ridge',25,19,20),
  art('stars-supported-horizon','camp-stars-horizon-frame',30,23,6,1,{activity:'camp-stars-view',look:'A supported picture frames the fictional ridge view. It is a language study, not a real sky or navigation guide.'}),
  ...card('stars-route-record',40,26,'route-empty','camp-stars-chart'),...card('stars-watch-pattern',23,25,'sky-pattern','camp-stars-sky'),
  ...study('watchground',47,37),art('stars-watch-rest','camp-welcome-rest-bench',24,32,3,1,{activity:'camp-stars-rest'}),
  exit('stars-stories-return',4,28,'storycircle',62,27,'left'),exit('stars-ridge-road',67,28,'ridgeroute',7,40,'right'),exit('stars-traveller-path',51,40,'travellerstop',26,7,'down'),
 ],people:[person('nafisasurveyor',32,30,'camp-stars-plan','up')]},
 ridgeroute:{name:BEDOUIN_STARS_NAMES.ridgeroute,districtId:district,w:76,h:52,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:36,w:9,h:11}],start:{x:12,y:40,dir:'up'},ground:ridgeGround,objects:[
  art('stars-ridge-hill','camp-stars-hill',17,30,3,1,{look:'The hill lies north of the first stopping place.'}),
  ...ridge('stars-hill-edge',10,28,14),art('stars-ridge-slope','camp-stars-slope',39,24,4,2,{look:'The visible inclined rock lies east of the middle stopping place.'}),...ridge('stars-high-edge',54,10,20),...ridge('stars-valley-lip',62,31,12),
  {id:'stars-valley-view',kind:'sand-patch',x:62,y:19,w:12,h:12,ground:true,solid:false,shape:'rect',tone:'boundaryGround',look:'The low valley lies east of the upper stopping place; its boundary cannot be crossed.'},
  ...Object.entries(BEDOUIN_STARS_STOPS).map(([stop,p])=>({id:p.id,kind:'exit',x:p.x,y:p.y,solid:false,activity:'camp-stars-stop',stop,look:'A clear stopping bay beside the ridge landmark.'})),
  ...card('stars-ridge-observation',25,38,'observation-hill','camp-stars-observation'),...study('ridgeroute',8,43),
  exit('stars-ridge-return',4,40,'watchground',64,28,'left'),
 ],people:[]},
 observationshelter:room('observationshelter','woven-green',[
  ...card('stars-observed-position',9,8,'observation-hill','camp-stars-compare'),...card('stars-shelter-pattern',18,8,'sky-pattern','camp-stars-sky'),
  art('stars-shelter-bench','camp-welcome-rest-bench',6,14,3,1,{activity:'camp-stars-rest'}),...study('observationshelter',20,15),door('stars-observation-return',13,20,'watchground',11,14),
 ],[person('lamisobserver',13,10,'camp-stars-compare')]),
 charttent:room('charttent','woven-blue',[
  ...card('stars-corrected-route',9,8,'route-proposed-outward','camp-stars-correct'),...card('stars-chart-personal',8,13,'personal-view','camp-stars-personal'),
  ...study('charttent',20,15),door('stars-chart-return',13,20,'watchground',49,14),
 ],[person('sihamchartkeeper',13,10,'camp-stars-correct')]),
 travellerstop:{name:BEDOUIN_STARS_NAMES.travellerstop,districtId:district,w:60,h:42,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:22,y:0,w:10,h:10}],start:{x:27,y:24,dir:'up'},ground:paths(60,42,[[24,0,7,29],[12,20,34,7],[12,23,6,13]]),objects:[
  ...ridge('stars-traveller-edge',18,18,22),
  art('stars-traveller-rest','camp-welcome-rest-bench',20,25,3,1,{activity:'camp-stars-rest'}),...card('stars-traveller-route',31,24,'route-empty','camp-stars-relay'),
  ...card('stars-traveller-discovery',41,31,'observation-valley','camp-stars-discovery'),...study('travellerstop',14,31),
  exit('stars-traveller-return',27,4,'watchground',51,37,'up'),
 ],people:[person('nawfaltraveller',28,24,'camp-stars-relay'),person('khalidaresthost',24,28,'camp-stars-return','up')]},
 guidetent:room('guidetent','woven-red',[
  art('stars-guide-bench','camp-welcome-rest-bench',6,6,3,1,{activity:'camp-stars-rest'}),...card('stars-guide-account',9,8,'route-empty','camp-stars-return'),
  ...study('guidetent',20,15),door('stars-guide-return',13,20,'watchground',12,38),
 ],[person('mahdiguide',13,10,'camp-stars-guide')]),
};
