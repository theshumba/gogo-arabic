// Unregistered Ridge Arrival construction. No runtime place, story pass or page is added here.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
const district='mountain_village:ridge_arrival';
export const MOUNTAIN_ARRIVAL_NAMES={ridgeentry:'The ridge arrival',ridgesquare:'The stair terrace',travellerslodge:'The travellers’ lodge',restcourtyard:'The rest courtyard',ridgeguidehouse:'The guide’s house',lowerlookout:'The lower lookout'};
export const MOUNTAIN_ARRIVAL_IDS=Object.fromEntries(Object.keys(MOUNTAIN_ARRIVAL_NAMES).map((id,i)=>[id,district+':'+['arrival-path','village-square','travellers-lodge','rest-courtyard','guide-house','lower-lookout'][i]]));
export const MOUNTAIN_ARRIVAL_CAST=[['ridgezaynacoordinator','Zayna','ridge_zayna'],['ridgekamaltraveller','Kamal','ridge_kamal'],['ridgehanahost','Hana','ridge_hana'],['ridgerubaguide','Ruba','ridge_ruba'],['ridgelatifawatcher','Latifa','ridge_latifa'],['ridgemahirteacher','Mahir','ridge_mahir']];
export const MOUNTAIN_ARRIVAL_TRAVELLER={person:'ridgekamaltraveller',home:{map:'ridgesquare',x:35,y:29,dir:'left'}};
export const MOUNTAIN_ARRIVAL_ROUTES={
 shade:[{map:'ridgesquare',x:70,y:31,dir:'right'},{map:'restcourtyard',x:8,y:27,dir:'right'},{map:'restcourtyard',x:29,y:25,dir:'up'}],
 inside:[{map:'ridgesquare',x:42,y:29,dir:'up'},{map:'travellerslodge',x:13,y:18,dir:'up'},{map:'travellerslodge',x:8,y:14,dir:'up'}],
};
export const MOUNTAIN_ARRIVAL_RETURNS={
 shade:[{map:'restcourtyard',x:8,y:27,dir:'left'},{map:'ridgesquare',x:70,y:31,dir:'left'},{...MOUNTAIN_ARRIVAL_TRAVELLER.home}],
 inside:[{map:'travellerslodge',x:13,y:18,dir:'down'},{map:'ridgesquare',x:42,y:29,dir:'down'},{...MOUNTAIN_ARRIVAL_TRAVELLER.home}],
};
export const MOUNTAIN_ARRIVAL_ART=Object.fromEntries([
 ['cliff',48,48],['pine',32,64],['lodge-front',112,96],['guide-front',96,80],['stair',64,32],['bench',48,24],['covered-bench',48,24],['chair',24,32],['bed',32,48],['blanket',32,24],['cup',16,16],['body-sheet',32,24],['weather-frame',80,64],['rest-account',32,24],['condition-card',32,24],['feeling-card',32,24],['help-card',32,24],['heat-card',32,24],['cold-card',32,24],['fog-card',32,24],['snow-card',32,24],['step-card',32,24],['shelter-picture',32,24],['shade',96,64],['shade-post',16,48],['pine-planter',32,32],
].map(([id,w,h])=>['ridge-arrival-'+id,{w,h,original:'scripts/build-mountain-arrival-assets.py'}]));
for(const id of ['body-foot','body-back','body-whole','body-knee','body-forearm','body-shoulder','rest-shade','rest-room'])MOUNTAIN_ARRIVAL_ART['ridge-arrival-'+id]={w:32,h:24,original:'scripts/build-mountain-arrival-assets.py'};
for(const id of ['weather-wind','weather-fog'])MOUNTAIN_ARRIVAL_ART['ridge-arrival-'+id]={w:80,h:64,original:'scripts/build-mountain-arrival-assets.py'};
MOUNTAIN_ARRIVAL_ART['ridge-arrival-seated-kamal']={w:16,h:24,original:'scripts/build-mountain-arrival-assets.py'};
const person=(id,x,y,activity,dir='down')=>({id,x,y,dir,activity});
const paths=(w,h,rects)=>nativePaths(w,h,rects).map(r=>r.replaceAll('p','='));
const card=(id,x,y,asset,activity,extra={})=>[table(id+'-table',x,y),item(id+'-card','ridge-arrival-'+asset,x,y,id+'-table',activity,extra)];
const study=(id,x,y)=>card('ridge-study:'+id,x,y,'body-sheet','ridge-arrival-study',{study:id});
const cliff=(id,x,y,count)=>Array.from({length:count},(_,i)=>art(id+':'+i,'ridge-arrival-cliff',x+i*3,y,3,1));
const front=(id,asset,x,y,to,width)=>art(id,'ridge-arrival-'+asset,x,y,width,3,{doors:[{x:x+Math.floor(width/2),y:y+2,to,ax:13,ay:18,dir:'up'}]});
const room=(id,objects,people)=>({name:MOUNTAIN_ARRIVAL_NAMES[id],districtId:district,w:28,h:22,interior:true,floor:'mountain-boards',nativeGroundLayers:true,start:{x:13,y:17,dir:'up'},ground:Array.from({length:22},(_,y)=>y<2||y===21?'#'.repeat(28):'#'+'.'.repeat(26)+'#'),objects,people});
export const MOUNTAIN_ARRIVAL_SPACES={
 ridgeentry:{name:MOUNTAIN_ARRIVAL_NAMES.ridgeentry,districtId:district,w:72,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:23,w:9,h:12},{x:63,y:23,w:9,h:12}],start:{x:28,y:28,dir:'right'},ground:paths(72,48,[[0,26,72,7],[26,17,9,23],[27,17,30,5]]),objects:[
  ...cliff('ridge-entry-upper-west',20,25,3),...cliff('ridge-entry-upper-east',33,25,6),...cliff('ridge-entry-lower-edge',35,36,8),art('ridge-entry-stairs','ridge-arrival-stair',29,24,4,2,{solid:false,ground:true}),
  art('ridge-entry-pine-west','ridge-arrival-pine',15,21,2,1),art('ridge-entry-pine-east','ridge-arrival-pine',58,22,2,1),
  ...card('ridge-entry-help',24,27,'help-card','ridge-arrival-request'),...card('ridge-entry-rest',38,27,'rest-account','ridge-arrival-memory'),...study('ridgeentry',23,35),
  art('ridge-entry-rest-bench','ridge-arrival-bench',36,31,3,1,{activity:'ridge-arrival-rest'}),
  exit('ridge-entry-camp-return',4,29,'mountainroad',58,26,'left'),exit('ridge-entry-square-path',67,29,'ridgesquare',6,31,'right'),
 ],people:[person('ridgezaynacoordinator',30,28,'ridge-arrival-plan','left')]},
 ridgesquare:{name:MOUNTAIN_ARRIVAL_NAMES.ridgesquare,districtId:district,w:80,h:60,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:26,w:9,h:12},{x:71,y:26,w:9,h:12}],start:{x:33,y:29,dir:'right'},ground:paths(80,60,[[0,28,80,7],[30,14,9,35],[14,17,51,5],[14,18,7,23],[56,18,8,28],[19,40,44,6]]),objects:[
  front('ridge-lodge-front','lodge-front',39,25,'travellerslodge',7),front('ridge-guide-front','guide-front',25,25,'ridgeguidehouse',6),
  ...cliff('ridge-square-upper-west',20,23,4),...cliff('ridge-square-upper-east',36,23,6),art('ridge-square-stair-centre','ridge-arrival-stair',32,21,4,2,{solid:false,ground:true}),
  art('ridge-square-waiting-bench','ridge-arrival-bench',39,29,3,1,{activity:'ridge-arrival-rest'}),...card('ridge-square-request',30,28,'condition-card','ridge-arrival-request'),
  art('ridge-square-pine-west','ridge-arrival-pine',14,32,2,1),art('ridge-square-pine-east','ridge-arrival-pine',57,32,2,1),
  ...card('ridge-square-directions',44,37,'shelter-picture','ridge-arrival-plan'),...study('ridgesquare',25,39),
  exit('ridge-square-entry-return',4,31,'ridgeentry',64,29,'left'),exit('ridge-square-rest-path',75,31,'restcourtyard',6,27,'right'),exit('ridge-square-lookout-path',35,49,'lowerlookout',32,8,'down'),
 ],people:[person('ridgekamaltraveller',35,29,'ridge-arrival-guest','left')]},
 travellerslodge:room('travellerslodge',[
  ...card('ridge-lodge-account',8,8,'rest-account','ridge-arrival-host'),...card('ridge-lodge-blanket',17,8,'blanket','ridge-arrival-shelter'),
  art('ridge-lodge-chair','ridge-arrival-chair',8,13,2,1,{activity:'ridge-arrival-seat',seat:'lodge'}),art('ridge-lodge-bed','ridge-arrival-bed',17,13,2,2,{look:'A made bed keeps its folded cover on the mattress.'}),
  ...card('ridge-lodge-cup',13,14,'cup','ridge-arrival-look'),...study('travellerslodge',20,17),door('ridge-lodge-return',13,20,'ridgesquare',42,29),
 ],[person('ridgehanahost',13,10,'ridge-arrival-host','left')]),
 restcourtyard:{name:MOUNTAIN_ARRIVAL_NAMES.restcourtyard,districtId:district,w:64,h:44,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:22,w:10,h:12}],start:{x:29,y:27,dir:'up'},ground:paths(64,44,[[0,24,47,7],[24,14,10,21],[23,33,24,5]]),objects:[
  ...cliff('ridge-rest-back-wall',19,14,10),art('ridge-rest-shade','ridge-arrival-shade',26,25,6,1,{solid:false}),art('ridge-rest-shade-west-post','ridge-arrival-shade-post',26,25,1,1),art('ridge-rest-shade-east-post','ridge-arrival-shade-post',31,25,1,1),art('ridge-rest-supported-bench','ridge-arrival-covered-bench',27,24,3,1,{activity:'ridge-arrival-seat',seat:'courtyard'}),
  ...card('ridge-rest-helper',35,24,'help-card','ridge-arrival-escort'),...card('ridge-rest-feeling',24,28,'feeling-card','ridge-arrival-reading'),...card('ridge-rest-temperature',38,31,'cold-card','ridge-arrival-reading'),...study('restcourtyard',18,32),
  art('ridge-rest-pine-west','ridge-arrival-pine',13,23,2,1),art('ridge-rest-pine-east','ridge-arrival-pine',47,24,2,1),exit('ridge-rest-square-return',4,27,'ridgesquare',72,31,'left'),
 ],people:[person('ridgerubaguide',33,27,'ridge-arrival-escort','left')]},
 ridgeguidehouse:room('ridgeguidehouse',[
  art('ridge-guide-weather-frame','ridge-arrival-weather-frame',8,8,5,1,{activity:'ridge-arrival-weather',look:'Observed cloud, wind and fog symbols have separate spaces on the supported frame.'}),
  ...card('ridge-guide-condition',17,8,'condition-card','ridge-arrival-report'),...card('ridge-guide-step',8,13,'step-card','ridge-arrival-reading'),...card('ridge-guide-heat',17,13,'heat-card','ridge-arrival-reading'),...study('ridgeguidehouse',20,17),door('ridge-guide-return',13,20,'ridgesquare',28,29),
 ],[person('ridgemahirteacher',13,10,'ridge-arrival-trial','left')]),
 lowerlookout:{name:MOUNTAIN_ARRIVAL_NAMES.lowerlookout,districtId:district,w:68,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:28,y:0,w:10,h:11}],start:{x:32,y:27,dir:'down'},ground:paths(68,48,[[30,0,7,33],[19,22,31,8],[17,30,34,5]]),objects:[
  ...cliff('ridge-lookout-parapet',19,31,10),art('ridge-lookout-weather-frame','ridge-arrival-weather-frame',29,23,5,1,{activity:'ridge-arrival-observation'}),
  ...card('ridge-lookout-fog',19,24,'fog-card','ridge-arrival-compare'),...card('ridge-lookout-snow',41,24,'snow-card','ridge-arrival-compare'),...study('lowerlookout',20,34),art('ridge-lookout-rest-bench','ridge-arrival-bench',38,34,3,1,{activity:'ridge-arrival-rest'}),
  art('ridge-lookout-pine-west','ridge-arrival-pine',15,21,2,1),art('ridge-lookout-pine-east','ridge-arrival-pine',51,22,2,1),exit('ridge-lookout-square-return',33,4,'ridgesquare',35,46,'up'),
 ],people:[person('ridgelatifawatcher',35,27,'ridge-arrival-observation','left')]},
};
