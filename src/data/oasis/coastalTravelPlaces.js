import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
export const COASTAL_TRAVEL_DISTRICT_ID='coastal_port:travel_office';
export const COASTAL_TRAVEL_NAMES={coastalTravelCourt:'The records court',coastalTravelLane:'The office lane junction',coastalTravelOffice:'The travel and ticket office',coastalTravelLogbook:'The dated logbook room',coastalTravelCharts:'The chart room',coastalTravelHome:'The former clerk’s home'};
// Preserve approved route IDs and original purposes, without altering that shared graph’s ordering.
export const COASTAL_TRAVEL_IDS={coastalTravelCourt:'coastal_port:records:records-court',coastalTravelLane:'coastal_port:records:office-lane',coastalTravelOffice:'coastal_port:records:ticket-office',coastalTravelLogbook:'coastal_port:records:logbook-room',coastalTravelCharts:'coastal_port:records:chart-room',coastalTravelHome:'coastal_port:records:clerk-home'};
export const COASTAL_TRAVEL_PLANNED_PURPOSE='Resolve an arrival-date discrepancy using short past accounts';
export const COASTAL_TRAVEL_PLANNED_PURPOSES=Object.fromEntries(Object.keys(COASTAL_TRAVEL_IDS).map(id=>[id,id==='coastalTravelCourt'?COASTAL_TRAVEL_PLANNED_PURPOSE:'Support resolve an arrival-date discrepancy using short past accounts at '+({coastalTravelLane:'office lane',coastalTravelOffice:'ticket office',coastalTravelLogbook:'logbook room',coastalTravelCharts:'chart room',coastalTravelHome:'clerk home'}[id])]));
export const COASTAL_TRAVEL_CAST=[['coastalTravelSafiya','Safiya','coastalTravel_safiya'],['coastalTravelSamir','Samir','coastalTravel_samir'],['coastalTravelNawal','Nawal','coastalTravel_nawal'],['coastalTravelLuay','Luay','coastalTravel_luay'],['coastalTravelBashir','Bashir','coastalTravel_bashir'],['coastalTravelHind','Hind','coastalTravel_hind']];
const prefix='coastalTravel-',piece=(id,asset,x,y,w=1,h=1,extra={})=>art(prefix+id,prefix+asset,x,y,w,h,extra);
const card=(id,x,y,asset,activity,extra={})=>[table(prefix+id+'-table',x,y),item(prefix+id+'-card',prefix+asset,x,y,prefix+id+'-table',activity,extra)];
const study=(id,x,y)=>card('study:'+id,x,y,'study-card','coastal-travel-study',{study:id});
const person=(id,x,y,activity,dir='down')=>({id:'coastalTravel'+id,x,y,activity:'coastal-travel-'+activity,dir});
const paths=(w,h,p)=>nativePaths(w,h,p).map(r=>r.replaceAll('p','='));
const room=(id,objects,people)=>({name:COASTAL_TRAVEL_NAMES[id],districtId:COASTAL_TRAVEL_DISTRICT_ID,plannedRouteId:COASTAL_TRAVEL_IDS[id],plannedPurpose:COASTAL_TRAVEL_PLANNED_PURPOSES[id],w:32,h:28,interior:true,floor:'mountain-boards',nativeGroundLayers:true,start:{x:14,y:24,dir:'up'},ground:Array.from({length:28},(_,y)=>y<2||y===27?'#'.repeat(32):'#'+'.'.repeat(30)+'#'),objects,people});
const outside=(id,w,h,p,start,objects,people)=>({name:COASTAL_TRAVEL_NAMES[id],districtId:COASTAL_TRAVEL_DISTRICT_ID,plannedRouteId:COASTAL_TRAVEL_IDS[id],plannedPurpose:COASTAL_TRAVEL_PLANNED_PURPOSES[id],w,h,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,start,ground:paths(w,h,p),objects,people});
const front=(id,x,y,to)=>piece(id,'office-front',x,y,6,3,{doors:[{x:x+3,y:y+2,to,ax:14,ay:24,dir:'up'}]});
export const COASTAL_TRAVEL_SPACES={
 coastalTravelCourt:outside('coastalTravelCourt',72,48,[[0,25,72,8],[23,18,22,18]],{x:29,y:28,dir:'right'},[
  piece('court-arcade','court-arcade',26,19,8,3,{look:'The records-court arcade shelters the dated witness directory.'}),piece('court-directory','directory',31,23,3,2,{look:'A supported directory distinguishes a remembered meeting from today’s route.'}),...card('court-visit',33,31,'court-stop','coastal-travel-stop',{destination:'court'}),...card('court-memory',25,23,'evening-account','coastal-travel-reading'),...study('coastalTravelCourt',23,33),piece('court-rest','bench',34,35,3,1,{activity:'coastal-travel-rest'}),
  exit(prefix+'boatyard-return',4,28,'coastalBoatyard-integration-pending',0,0,'left',{requiresIntegration:true}),exit(prefix+'court-lane',67,28,'coastalTravelLane',6,28,'right'),
 ],[person('Safiya',29,27,'court-keeper','right')]),
 coastalTravelLane:outside('coastalTravelLane',80,52,[[0,25,80,8],[25,10,10,34],[17,17,47,8]],{x:29,y:28,dir:'up'},[
  ...card('first-route',25,24,'route-empty','coastal-travel-route',{route:'first'}),...card('revised-route',32,24,'route-empty','coastal-travel-route',{route:'revised'}),...card('marker-stock',36,33,'markers-two','coastal-travel-supplies'),piece('junction-signpost','signpost',28,19,2,2),front('ticket-front',43,24,'coastalTravelOffice'),front('logbook-front',27,12,'coastalTravelLogbook'),front('chart-front',37,17,'coastalTravelCharts'),...study('coastalTravelLane',23,34),
  exit(prefix+'lane-court',4,28,'coastalTravelCourt',64,28,'left'),exit(prefix+'lane-home',75,28,'coastalTravelHome',6,28,'right'),
 ],[person('Samir',29,26,'guide','down')]),
 coastalTravelOffice:room('coastalTravelOffice',[
  ...card('original',8,9,'original-plan','coastal-travel-original'),...card('revision',17,9,'revision-empty','coastal-travel-revision'),...card('calendar',22,5,'calendar','coastal-travel-calendar'),piece('office-calendar-wall','calendar-wall',11,4,4,2,{wall:true}),...study('coastalTravelOffice',22,16),piece('office-rest','bench',5,17,3,1,{activity:'coastal-travel-rest'}),door(prefix+'office-return',14,26,'coastalTravelLane',46,28),
 ],[person('Nawal',14,11,'coordinator','left')]),
 coastalTravelLogbook:room('coastalTravelLogbook',[
  ...card('date-account',9,9,'evening-account','coastal-travel-reading'),...card('final-stop',18,9,'logbook-stop','coastal-travel-stop',{destination:'logbook'}),piece('archive-shelf','shelf',11,4,4,2),...study('coastalTravelLogbook',22,16),door(prefix+'logbook-return',14,26,'coastalTravelLane',30,17),
 ],[person('Luay',14,11,'date-clerk','left')]),
 coastalTravelCharts:room('coastalTravelCharts',[
  ...card('outcome',9,9,'outcome-empty','coastal-travel-reading'),...card('comparison',18,9,'map-comparison','coastal-travel-discovery'),piece('wall-chart','chart-wall',11,4,5,2,{wall:true}),...study('coastalTravelCharts',22,16),door(prefix+'charts-return',14,26,'coastalTravelLane',40,21),
 ],[person('Bashir',14,11,'mentor','left')]),
 coastalTravelHome:outside('coastalTravelHome',64,48,[[0,25,64,8],[24,18,15,21]],{x:29,y:28,dir:'up'},[
  piece('home-front','home-front',27,20,6,3,{look:'The former clerk’s shaded front court retains her meeting account.'}),piece('home-shade','shade',24,24,6,1,{solid:false}),piece('home-post-west','post',24,24),piece('home-post-east','post',29,24),...card('home-visit',34,31,'home-stop','coastal-travel-stop',{destination:'home'}),...card('home-memory',24,32,'evening-account','coastal-travel-reading'),...study('coastalTravelHome',23,36),piece('home-rest','bench',33,35,3,1,{activity:'coastal-travel-rest'}),exit(prefix+'home-lane',4,28,'coastalTravelLane',72,28,'left'),
 ],[person('Hind',30,27,'former-clerk','left')]),
};
export const COASTAL_TRAVEL_DESTINATIONS={court:{map:'coastalTravelCourt',object:prefix+'court-visit-card',person:'coastalTravelSafiya'},home:{map:'coastalTravelHome',object:prefix+'home-visit-card',person:'coastalTravelHind'},logbook:{map:'coastalTravelLogbook',object:prefix+'final-stop-card',person:'coastalTravelLuay'}};
export const COASTAL_TRAVEL_RETURNS={keeper:'coastalTravelSafiya',guide:'coastalTravelSamir',coordinator:'coastalTravelNawal',clerk:'coastalTravelLuay',mentor:'coastalTravelBashir',witness:'coastalTravelHind'};
