import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
export const COASTAL_BOATYARD_DISTRICT_ID='coastal_port:shipwrights';
export const COASTAL_BOATYARD_NAMES={coastalBoatyardGate:'The boatyard gate',coastalBoatyardSlip:'The dry repair slip',coastalBoatyardTimber:'The timber workshop',coastalBoatyardLoft:'The sail loft',coastalBoatyardRecords:'The work account room',coastalBoatyardLaunch:'The launch walk'};
export const COASTAL_BOATYARD_IDS=Object.fromEntries(Object.keys(COASTAL_BOATYARD_NAMES).map(id=>[id,COASTAL_BOATYARD_DISTRICT_ID+':'+id]));
export const COASTAL_BOATYARD_CAST=[['coastalBoatyardSawsan','Sawsan','coastalBoatyard_sawsan'],['coastalBoatyardRuqayya','Ruqayya','coastalBoatyard_ruqayya'],['coastalBoatyardBilal','Bilal','coastalBoatyard_bilal'],['coastalBoatyardDana','Dana','coastalBoatyard_dana'],['coastalBoatyardYasir','Yasir','coastalBoatyard_yasir'],['coastalBoatyardMarwan','Marwan','coastalBoatyard_marwan']];
const prefix='coastalBoatyard-',piece=(id,asset,x,y,w=1,h=1,extra={})=>art(prefix+id,prefix+asset,x,y,w,h,extra);
const card=(id,x,y,asset,activity,extra={})=>[table(prefix+id+'-table',x,y),item(prefix+id+'-card',prefix+asset,x,y,prefix+id+'-table',activity,extra)];
const study=(id,x,y)=>card('study:'+id,x,y,'study-card','coastal-boatyard-study',{study:id});
const person=(id,x,y,activity,dir='down')=>({id:'coastalBoatyard'+id,x,y,activity:'coastal-boatyard-'+activity,dir});
const paths=(w,h,p)=>nativePaths(w,h,p).map(r=>r.replaceAll('p','='));
const room=(id,objects,people)=>({name:COASTAL_BOATYARD_NAMES[id],districtId:COASTAL_BOATYARD_DISTRICT_ID,w:32,h:28,interior:true,floor:'mountain-boards',nativeGroundLayers:true,start:{x:14,y:24,dir:'up'},ground:Array.from({length:28},(_,y)=>y<2||y===27?'#'.repeat(32):'#'+'.'.repeat(30)+'#'),objects,people});
const front=(id,x,y,to)=>piece(id,'workshop',x,y,6,3,{doors:[{x:x+3,y:y+2,to,ax:14,ay:24,dir:'up'}]});
export const COASTAL_BOATYARD_SPACES={
 coastalBoatyardGate:{name:COASTAL_BOATYARD_NAMES.coastalBoatyardGate,districtId:COASTAL_BOATYARD_DISTRICT_ID,w:72,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,start:{x:28,y:26,dir:'right'},ground:paths(72,48,[[0,23,72,8],[22,16,22,23]]),objects:[
  piece('gate-shade','shade',24,24,6,1,{solid:false}),piece('gate-post-west','post',24,24),piece('gate-post-east','post',29,24),...card('gate-account',32,23,'original-account','coastal-boatyard-reading'),...study('coastalBoatyardGate',24,32),piece('gate-rest','bench',32,34,3,1,{activity:'coastal-boatyard-rest'}),
  exit(prefix+'arrival-return',4,26,'arrival-route-integration-pending',0,0,'left',{requiresIntegration:true}),exit(prefix+'slip-path',67,26,'coastalBoatyardSlip',6,28,'right'),
 ],people:[person('Sawsan',29,26,'coordinator','left')]},
 coastalBoatyardSlip:{name:COASTAL_BOATYARD_NAMES.coastalBoatyardSlip,districtId:COASTAL_BOATYARD_DISTRICT_ID,w:80,h:52,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,start:{x:28,y:28,dir:'up'},ground:paths(80,52,[[0,25,80,8],[18,17,43,8],[22,26,18,12]]).map((r,y)=>y>=38?'~'.repeat(80):r),objects:[
  // The cradle and hull share a real support. The working foot tiles stay alongside them.
  piece('cradle','cradle',24,21,6,3),piece('boat','boat-damaged',24,21,6,3,{on:prefix+'cradle',activity:'coastal-boatyard-hull',look:'One dry boat remains on its cradle. No departure is claimed.'}),
  front('timber-front',43,24,'coastalBoatyardTimber'),front('loft-front',56,24,'coastalBoatyardLoft'),...card('hull-check',33,30,'hull-card','coastal-boatyard-hull-check'),...card('sail-check',23,31,'sail-card','coastal-boatyard-sail-check'),...study('coastalBoatyardSlip',38,32),
  ...Array.from({length:20},(_,i)=>piece('shore:'+i,'edge',i*4,37,4,1)),exit(prefix+'gate-return',4,28,'coastalBoatyardGate',64,26,'left'),exit(prefix+'records-path',75,28,'coastalBoatyardRecords',6,26,'right'),exit(prefix+'launch-path',28,8,'coastalBoatyardLaunch',30,40,'up'),
 ],people:[person('Ruqayya',31,27,'inspector','left')]},
 coastalBoatyardTimber:room('coastalBoatyardTimber',[
  table(prefix+'kit-rack',10,12,'One plank, two wooden pegs and one wax portion have a supported kit.'),...card('original',18,9,'original-account','coastal-boatyard-original-check'),piece('tool-wall','tool-wall',12,5,4,1),piece('shavings-bin','shavings-bin',24,6),...study('coastalBoatyardTimber',22,16),door(prefix+'timber-return',14,26,'coastalBoatyardSlip',46,28),
 ],[person('Bilal',13,11,'carpenter','left')]),
 coastalBoatyardLoft:room('coastalBoatyardLoft',[
  table(prefix+'cutting-bench',10,12,'Three finite cloth pieces occupy the supported cutting bench.'),table(prefix+'thread-rack',12,12,'The one thread spool stays beside the cutting bench.'),...card('measurement',18,9,'measure-card','coastal-boatyard-measure'),piece('loft-tool-wall','loft-tools',12,5,4,1),...study('coastalBoatyardLoft',22,16),door(prefix+'loft-return',14,26,'coastalBoatyardSlip',59,28),
 ],[person('Dana',13,11,'sailmaker','left')]),
 coastalBoatyardRecords:room('coastalBoatyardRecords',[
  ...card('record-old',9,9,'original-account','coastal-boatyard-old-reading'),...card('record-current',17,9,'revised-account','coastal-boatyard-revised-check'),{id:prefix+'record-shelf',kind:'bookshelf',x:23,y:5,w:2},...study('coastalBoatyardRecords',22,16),door(prefix+'records-return',14,26,'coastalBoatyardSlip',72,28),
 ],[person('Yasir',14,11,'clerk','left')]),
 coastalBoatyardLaunch:{name:COASTAL_BOATYARD_NAMES.coastalBoatyardLaunch,districtId:COASTAL_BOATYARD_DISTRICT_ID,w:64,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,start:{x:30,y:31,dir:'up'},ground:paths(64,48,[[26,24,12,20],[18,25,31,10]]).map((r,y)=>y<23?'~'.repeat(64):r),objects:[
  piece('launch-winch','winch',32,27,3,2),...card('launch-account',24,27,'complete-account','coastal-boatyard-reading'),...card('launch-samples',33,33,'coating-samples','coastal-boatyard-discovery'),...study('coastalBoatyardLaunch',24,33),piece('launch-rest','bench',33,30,3,1,{activity:'coastal-boatyard-rest'}),exit(prefix+'launch-return',30,43,'coastalBoatyardSlip',28,11,'down'),
 ],people:[person('Marwan',29,30,'mentor','right')]},
};
export const COASTAL_BOATYARD_WORK_TARGETS={
 'take-kit':{map:'coastalBoatyardTimber',object:prefix+'kit-rack'},
 'fit-plank':{map:'coastalBoatyardSlip',object:prefix+'boat'},'peg-plank':{map:'coastalBoatyardSlip',object:prefix+'boat'},'seal-seam':{map:'coastalBoatyardSlip',object:prefix+'boat'},
 'cut-patch':{map:'coastalBoatyardLoft',object:prefix+'cutting-bench'},'stitch-patch':{map:'coastalBoatyardLoft',object:prefix+'cutting-bench'},'mount-sail':{map:'coastalBoatyardSlip',object:prefix+'boat'},
};
export const COASTAL_BOATYARD_RETURNS={coordinator:'coastalBoatyardSawsan',inspector:'coastalBoatyardRuqayya',carpenter:'coastalBoatyardBilal',sailmaker:'coastalBoatyardDana',clerk:'coastalBoatyardYasir',mentor:'coastalBoatyardMarwan'};
