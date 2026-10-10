// Unregistered shared native Departure places; owner and language review remain pending.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
const district='mountain_village:departure';
export const MOUNTAIN_PASS_NAMES={passcourt:'Pass Departure',passcouncil:'The departure council',passshelter:'The stopping shelter',passstation:'The guide station',highpass:'The high pass',passlanding:'The onward landing'};
export const MOUNTAIN_PASS_IDS=Object.fromEntries(Object.keys(MOUNTAIN_PASS_NAMES).map((id,i)=>[id,district+':'+['court','council','shelter','station','high-pass','landing'][i]]));
export const MOUNTAIN_PASS_CAST=[['passnabilcoordinator','Nabil','pass_nabil'],['passsawsanplanner','Sawsan','pass_sawsan'],['passsalimattendant','Salim','pass_salim'],['passmariamguide','Mariam','pass_mariam'],['passkhadijaresthost','Khadija','pass_khadija'],['passiyadnextguide','Iyad','pass_iyad']];
export const MOUNTAIN_PASS_ART=Object.fromEntries([
 ['council-front',128,112],['station-front',128,112],['route-board',112,96],['stop-shelter',128,96],['pass-arch',96,96],['station-rack',64,64],
 ['earlier-plan',32,24],['current-plan',32,24],['condition-card',32,24],['weather-account',32,24],['needs-account',32,24],['earlier-retelling',32,24],['corrected-retelling',32,24],['rehearsal-card',32,24],['onward-card',32,24],
 ['quiet-marker',32,48],['account-marker',32,48],['ridge-marker',32,48],['held-route-book',16,12],['rest-support',48,32],
].map(([id,w,h])=>['pass-'+id,{w,h,original:'scripts/build-mountain-pass-assets.py'}]));
export const PASS_HELD_GRIPS={down:{x:0,y:12,behind:false},left:{x:-6,y:10,behind:false},right:{x:6,y:10,behind:false},up:{x:8,y:11,behind:true}};
const person=(id,x,y,activity,dir='down')=>({id,x,y,dir,activity});
const paths=(w,h,r)=>nativePaths(w,h,r).map(row=>row.replaceAll('p','='));
const cards=(id,x,y,asset,activity,extra={})=>[table(id+'-table',x,y),item(id+'-card',asset,x,y,id+'-table',activity,extra)];
const study=(id,x,y)=>cards('pass-study:'+id,x,y,'pass-rehearsal-card','pass-study',{study:id});
const cliff=(id,x,y,count)=>Array.from({length:count},(_,i)=>art(id+':'+i,'ridge-arrival-cliff',x+i*3,y,3,1));
const front=(id,asset,x,y,to,ax,ay)=>art(id,asset,x,y,8,3,{doors:[{x:x+4,y:y+2,to,ax,ay,dir:'up'}]});
const room=(id,objects,people)=>({name:MOUNTAIN_PASS_NAMES[id],districtId:district,w:32,h:26,interior:true,floor:'mountain-boards',nativeGroundLayers:true,start:{x:16,y:21,dir:'up'},ground:Array.from({length:26},(_,y)=>y<2||y===25?'#'.repeat(32):'#'+'.'.repeat(30)+'#'),objects,people});
export const MOUNTAIN_PASS_SPACES={
 passcourt:{name:MOUNTAIN_PASS_NAMES.passcourt,districtId:district,w:104,h:60,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:27,w:9,h:12},{x:95,y:27,w:9,h:12},{x:44,y:51,w:14,h:9}],start:{x:50,y:32,dir:'up'},ground:paths(104,60,[[0,29,104,7],[45,15,12,45],[21,27,12,20],[73,27,14,21]]),objects:[
  art('pass-court-route-board','pass-route-board',46,25,7,2,{activity:'pass-route-board',look:'A raised route board joins the changed account with the proposed stopping places.'}),
  ...cards('pass-court-weather',42,29,'pass-weather-account','pass-weather-reading'),...cards('pass-court-needs',55,29,'pass-needs-account','pass-needs-reading'),
  front('pass-council-front','pass-council-front',22,35,'passcouncil',16,21),front('pass-station-front','pass-station-front',75,35,'passstation',16,21),
  ...cliff('pass-court-upper-west',12,22,9),...cliff('pass-court-upper-east',65,22,8),...cliff('pass-court-lower',17,48,9),
  art('pass-court-pine-west','ridge-arrival-pine',14,35,2,1),art('pass-court-pine-east','ridge-arrival-pine',90,35,2,1),art('pass-court-rest','ridge-arrival-bench',37,35,3,1,{activity:'pass-rest'}),...study('passcourt',57,39),
  exit('pass-court-shelter-return',4,32,'sheltercourt',95,45,'left'),exit('pass-court-stopping-path',99,32,'passshelter',6,28,'right'),exit('pass-court-high-path',50,56,'highpass',6,50,'right'),
 ],people:[person('passnabilcoordinator',49,29,'pass-coordinator','left')]},
 passcouncil:room('passcouncil',[
  ...cards('pass-council-earlier',10,12,'pass-earlier-plan','pass-earlier-plan'),...cards('pass-council-current',18,12,'pass-current-plan','pass-current-plan'),...cards('pass-council-condition',18,17,'pass-condition-card','pass-condition-reading'),...study('passcouncil',9,18),door('pass-council-return',16,23,'passcourt',26,39),
 ],[person('passsawsanplanner',15,14,'pass-planner','up')]),
 passshelter:{name:MOUNTAIN_PASS_NAMES.passshelter,districtId:district,w:84,h:52,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:23,w:9,h:12},{x:75,y:23,w:9,h:12}],start:{x:39,y:31,dir:'up'},ground:paths(84,52,[[0,25,84,9],[24,24,32,16]]),objects:[
  ...cliff('pass-shelter-upper',12,21,20),...cliff('pass-shelter-lower',13,40,18),art('pass-stopping-shelter','pass-stop-shelter',34,25,8,2,{activity:'pass-stopping-place',look:'A sheltered seat and separate belongings support keep the two requests distinct.'}),
  art('pass-shelter-marker','pass-quiet-marker',31,29,2,1),...cards('pass-shelter-requests',39,30,'pass-needs-account','pass-stop-check',{stop:'shelter'}),art('pass-shelter-rest','pass-rest-support',24,33,3,1,{activity:'pass-rest'}),...study('passshelter',55,33),
  exit('pass-shelter-court-return',4,28,'passcourt',95,32,'left'),exit('pass-shelter-high-path',79,28,'highpass',6,32,'right'),
 ],people:[person('passsalimattendant',41,30,'pass-attendant','left')]},
 passstation:room('passstation',[
  art('pass-station-route-rack','pass-station-rack',5,8,4,2),art('pass-station-marker','pass-account-marker',24,10,2,1),...cards('pass-station-account',11,11,'pass-weather-account','pass-stop-check',{stop:'station'}),...cards('pass-station-route-book',16,14,'pass-held-route-book','pass-route-book'),...cards('pass-station-retelling',20,15,'pass-earlier-retelling','pass-retelling-reading'),...study('passstation',9,18),door('pass-station-return',16,23,'passcourt',79,39),
 ],[person('passmariamguide',15,14,'pass-guide','up')]),
 highpass:{name:MOUNTAIN_PASS_NAMES.highpass,districtId:district,w:112,h:60,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:27,w:9,h:12},{x:0,y:45,w:9,h:12},{x:103,y:27,w:9,h:12}],start:{x:47,y:30,dir:'up'},ground:paths(112,60,[[0,29,112,7],[0,47,42,7],[36,30,12,24],[38,26,24,14],[83,27,15,14]]),objects:[
  ...cliff('pass-high-upper-west',12,25,10),...cliff('pass-high-upper-east',57,25,15),...cliff('pass-high-lower-west',12,41,10),...cliff('pass-high-lower-east',59,40,15),
  art('pass-high-arch','pass-pass-arch',44,25,6,2,{activity:'pass-arch',look:'A stone arch stands beside the open path. Its supports leave the travel aisle clear.'}),art('pass-high-marker','pass-ridge-marker',42,29,2,1),...cards('pass-high-rehearsal',46,27,'pass-rehearsal-card','pass-stop-check',{stop:'pass'}),art('pass-high-rest','pass-rest-support',39,35,3,1,{activity:'pass-rest'}),...study('highpass',61,35),
  exit('pass-high-shelter-return',4,32,'passshelter',75,28,'left'),exit('pass-high-court-return',4,50,'passcourt',50,52,'up'),exit('pass-high-landing-path',107,32,'passlanding',6,28,'right'),
 ],people:[person('passkhadijaresthost',46,30,'pass-resthost','left')]},
 passlanding:{name:MOUNTAIN_PASS_NAMES.passlanding,districtId:district,w:84,h:52,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:23,w:9,h:12}],start:{x:36,y:31,dir:'up'},ground:paths(84,52,[[0,25,66,9],[29,24,13,19],[46,25,12,17]]),objects:[
  ...cliff('pass-landing-upper',13,22,18),...cliff('pass-landing-lower',13,40,18),...cards('pass-landing-earlier',30,27,'pass-earlier-retelling','pass-earlier-retelling'),...cards('pass-landing-corrected',38,27,'pass-corrected-retelling','pass-corrected-retelling'),...cards('pass-landing-onward',45,31,'pass-onward-card','pass-onward-reading'),art('pass-landing-rest','pass-rest-support',25,34,3,1,{activity:'pass-rest'}),...study('passlanding',50,36),
  exit('pass-landing-high-return',4,28,'highpass',103,32,'left'),
 ],people:[person('passiyadnextguide',35,30,'pass-nextguide','left')]},
};
export const MOUNTAIN_PASS_GUIDE={person:'passmariamguide',home:{map:'passstation',x:15,y:14,dir:'up'},meeting:{map:'passcourt',x:51,y:30,dir:'left'},onward:{map:'passlanding',x:37,y:30,dir:'left'},report:{map:'passcourt',x:51,y:30,dir:'left'}};
export const MOUNTAIN_PASS_STOPS={shelter:{map:'passshelter',x:38,y:31,dir:'up'},station:{map:'passstation',x:15,y:15,dir:'left'},pass:{map:'highpass',x:48,y:29,dir:'left'}};
export const MOUNTAIN_PASS_ROUTES={'shelter-first':['shelter','station','pass'],'station-first':['station','shelter','pass']};
