// Unregistered shared native Weather Ridge placements. Owner and language review remain pending.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
const district='mountain_village:weather';
export const MOUNTAIN_WEATHER_NAMES={weatherridge:'Weather Ridge',weatherinstruments:'The instrument workroom',weatherlookout:'The high lookout',weatherrecords:'The record room',weathercovered:'The covered passage',weatherrelay:'The relay shelter'};
export const MOUNTAIN_WEATHER_IDS=Object.fromEntries(Object.keys(MOUNTAIN_WEATHER_NAMES).map((id,i)=>[id,district+':'+['ridge','instruments','lookout','records','covered-passage','relay-shelter'][i]]));
export const MOUNTAIN_WEATHER_CAST=[['weathernadircoordinator','Nadir','weather_nadir'],['weatherlamiatools','Lamia','weather_lamia'],['weatherazizobserver','Aziz','weather_aziz'],['weatherwidadarchivist','Widad','weather_widad'],['weatherhusamvisitor','Husam','weather_husam'],['weatherbushramessenger','Bushra','weather_bushra']];
export const MOUNTAIN_WEATHER_ART=Object.fromEntries([
 ['instrument-front',144,112],['record-front',128,112],['relay-front',96,96],['mast',64,128],['collector',48,64],['vessel-stand',48,64],['wind-vane',48,48],['observation-marker',32,48],['shelter-roof',96,64],['notice-old',32,24],['notice-current',32,24],['notice-uncertain',32,24],['observation-note',32,24],['route-alternatives',32,24],['meeting-note',32,24],['vessel-empty',24,24],['vessel-filled',24,24],['wet-rock',32,24],['frost-rock',32,24],['held-note',16,10],['held-vessel-empty',16,12],['held-vessel-filled',16,12],['west-note',32,24],['east-note',32,24],['held-west-note',16,10],['held-east-note',16,10],
 ...['barq','raad','rutuba','balal','asifa','saqi','tawaqqu','tahdhir','himaya','malja','miqyas','dhawaban'].map(id=>['word-'+id,32,24]),
].map(([id,w,h])=>['weather-'+id,{w,h,original:'scripts/build-mountain-weather-assets.py'}]));
const person=(id,x,y,activity,dir='down')=>({id,x,y,dir,activity});
const paths=(w,h,r)=>nativePaths(w,h,r).map(row=>row.replaceAll('p','='));
const cards=(id,x,y,asset,activity,extra={})=>[table(id+'-table',x,y),item(id+'-card',asset,x,y,id+'-table',activity,extra)];
const study=(id,x,y)=>cards('weather-study:'+id,x,y,'weather-observation-note','weather-study',{study:id});
const cliff=(id,x,y,count)=>Array.from({length:count},(_,i)=>art(id+':'+i,'ridge-arrival-cliff',x+i*3,y,3,1));
const front=(id,asset,x,y,to,width,ax,ay)=>art(id,asset,x,y,width,3,{doors:[{x:x+Math.floor(width/2),y:y+2,to,ax,ay,dir:'up'}]});
const room=(id,w,h,objects,people)=>({name:MOUNTAIN_WEATHER_NAMES[id],districtId:district,w,h,interior:true,floor:'mountain-boards',nativeGroundLayers:true,start:{x:Math.floor(w/2),y:h-5,dir:'up'},ground:Array.from({length:h},(_,y)=>y<2||y===h-1?'#'.repeat(w):'#'+'.'.repeat(w-2)+'#'),objects,people});
export const MOUNTAIN_WEATHER_SPACES={
 weatherridge:{name:MOUNTAIN_WEATHER_NAMES.weatherridge,districtId:district,w:104,h:60,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:27,w:9,h:12},{x:95,y:27,w:9,h:12},{x:45,y:51,w:12,h:9}],start:{x:48,y:33,dir:'up'},ground:paths(104,60,[[0,29,104,7],[46,8,9,52],[20,28,13,18],[70,25,14,20]]),objects:[
  art('weather-ridge-mast','weather-mast',47,24,4,2,{activity:'weather-mast',look:'A fixed mast separates the two observation places from the older posted account.'}),
  ...cards('weather-ridge-old',42,29,'weather-notice-old','weather-old-account'),...cards('weather-ridge-current',54,29,'weather-notice-current','weather-current-account'),
  front('weather-instrument-front','weather-instrument-front',19,37,'weatherinstruments',9,18,23),front('weather-record-front','weather-record-front',73,24,'weatherrecords',8,16,19),front('weather-relay-front','weather-relay-front',71,40,'weatherrelay',6,14,19),
  ...cliff('weather-ridge-west-edge',13,24,9),...cliff('weather-ridge-east-edge',61,21,9),...cliff('weather-ridge-low-edge',20,47,9),
  art('weather-ridge-west-pine','ridge-arrival-pine',15,34,2,1),art('weather-ridge-east-pine','ridge-arrival-pine',87,36,2,1),...study('weatherridge',58,38),art('weather-ridge-rest','ridge-arrival-bench',37,35,3,1,{activity:'weather-rest'}),
  exit('weather-ridge-hearth-return',4,32,'hearthterrace',38,29,'up'),exit('weather-ridge-lookout-path',99,32,'weatherlookout',6,28,'right'),exit('weather-ridge-covered-path',50,56,'weathercovered',36,6,'down'),
 ],people:[person('weathernadircoordinator',49,29,'weather-coordinator','left')]},
 weatherinstruments:room('weatherinstruments',36,28,[
  art('weather-tools-collector','weather-collector',7,9,3,2,{activity:'weather-collector'}),...cards('weather-vessel-west',13,12,'weather-vessel-empty','weather-vessel-west'),...cards('weather-vessel-east',20,12,'weather-vessel-filled','weather-vessel-east'),
  art('weather-tools-vane','weather-wind-vane',26,10,3,1,{activity:'weather-vane'}),...cards('weather-tools-instructions',8,18,'weather-observation-note','weather-tool-reading'),...study('weatherinstruments',23,19),door('weather-tools-return',18,25,'weatherridge',23,41),
 ],[person('weatherlamiatools',17,15,'weather-toolkeeper','left')]),
 weatherlookout:{name:MOUNTAIN_WEATHER_NAMES.weatherlookout,districtId:district,w:80,h:52,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:23,w:9,h:12},{x:34,y:43,w:12,h:9}],start:{x:39,y:28,dir:'up'},ground:paths(80,52,[[0,25,68,8],[36,18,9,34],[21,20,40,7]]),objects:[
  ...cliff('weather-lookout-upper',13,17,17),...cliff('weather-lookout-lower-west',13,36,7),...cliff('weather-lookout-lower-east',46,36,9),
  art('weather-lookout-west-marker','weather-observation-marker',23,24,2,1,{activity:'weather-west-observation'}),art('weather-lookout-east-marker','weather-observation-marker',54,24,2,1,{activity:'weather-east-observation'}),
  art('weather-lookout-wet-stone','weather-wet-rock',29,28,2,1,{activity:'weather-wetness'}),art('weather-lookout-frost-stone','weather-frost-rock',48,28,2,1,{activity:'weather-frost'}),...cards('weather-lookout-west-note',38,25,'weather-west-note','weather-observation-reading'),...cards('weather-lookout-east-note',43,25,'weather-east-note','weather-observation-reading'),...study('weatherlookout',58,31),
  exit('weather-lookout-ridge-return',4,28,'weatherridge',95,32,'left'),exit('weather-lookout-covered-path',39,48,'weathercovered',64,28,'left'),
 ],people:[person('weatherazizobserver',40,27,'weather-observer','up')]},
 weatherrecords:room('weatherrecords',32,24,[
  ...cards('weather-record-old',6,8,'weather-notice-old','weather-old-record'),...cards('weather-record-current',22,8,'weather-notice-current','weather-current-record'),...cards('weather-record-uncertain',14,13,'weather-notice-uncertain','weather-uncertain-reading'),...study('weatherrecords',23,16),
  art('weather-record-rest','ridge-arrival-bench',5,16,3,1,{activity:'weather-rest'}),door('weather-record-return',16,21,'weatherridge',77,28),
 ],[person('weatherwidadarchivist',15,15,'weather-archivist','up')]),
 weathercovered:{name:MOUNTAIN_WEATHER_NAMES.weathercovered,districtId:district,w:72,h:52,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:31,y:0,w:12,h:9},{x:63,y:23,w:9,h:12}],start:{x:35,y:30,dir:'right'},ground:paths(72,52,[[33,0,8,38],[18,25,54,8],[19,24,11,16]]),objects:[
  ...cliff('weather-covered-west-edge',13,21,6),...cliff('weather-covered-east-edge',42,21,7),art('weather-covered-roof','weather-shelter-roof',33,25,6,1,{solid:false}),art('weather-covered-post-west','ridge-arrival-shade-post',33,26,1,1),art('weather-covered-post-east','ridge-arrival-shade-post',38,26,1,1),
  ...cards('weather-covered-routes',34,28,'weather-route-alternatives','weather-route-reading'),art('weather-covered-rest','ridge-arrival-bench',22,34,3,1,{activity:'weather-rest'}),...study('weathercovered',45,34),
  exit('weather-covered-ridge-return',36,4,'weatherridge',50,52,'up'),exit('weather-covered-lookout-return',68,28,'weatherlookout',39,44,'up'),
 ],people:[person('weatherhusamvisitor',36,30,'weather-visitor','left')]},
 weatherrelay:room('weatherrelay',28,24,[
  ...cards('weather-relay-west-note',6,9,'weather-west-note','weather-relay-west-note'),...cards('weather-relay-east-note',19,9,'weather-east-note','weather-relay-east-note'),...cards('weather-relay-meeting',12,14,'weather-meeting-note','weather-meeting-reading'),...study('weatherrelay',19,16),
  art('weather-relay-rest','ridge-arrival-bench',5,16,3,1,{activity:'weather-rest'}),door('weather-relay-return',14,21,'weatherridge',74,44),
 ],[person('weatherbushramessenger',13,16,'weather-messenger','up')]),
};
