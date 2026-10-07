const districtId='ancient_library:observatory';
export const OBSERVATORY_NAMES={observatorycourt:'Observatory court',roofstairs:'Roof stairs',observationroof:'Observation roof',observationrecords:'Observation record room',instrumentworkshop:'Instrument workshop',readerlodging:'Reader’s lodging'};
export const OBSERVATORY_IDS=Object.fromEntries(['observatory-court','roof-stairs','observation-roof','record-room','instrument-workshop','reader-lodging'].map((id,i)=>[Object.keys(OBSERVATORY_NAMES)[i],districtId+':'+id]));
export const OBSERVATORY_ART=Object.fromEntries([
 ...['display','display-ready'].map(id=>[id,96,64]),...['frame-covered','frame-open','frame-aligned',...['star','cloud','lamp'].map(id=>'view-'+id)].map(id=>[id,64,48]),
 ['stair-flight',64,64],['parapet',32,24],...['star','sky','night','day','morning','evening','light','dark','roof','stairs','observatory','lamp','drawing','observation','question','answer','record-star','record-cloud','record-lamp','personal-drawing','personal-sky'].map(id=>[id,32,24]),
].map(([id,w,h])=>['observatory-'+id,{w,h,original:'scripts/build-observatory-assets.py'}]));
const art=(id,asset,x,y,w=1,h=1,extra={})=>({id,kind:'native-art',asset,x,y,w,h,...extra});
const table=(id,x,y,extra={})=>({id,kind:'table',x,y,w:2,...extra});
const item=(id,asset,x,y,on,activity,extra={})=>({id,kind:'on-surface',asset,x,y,on,offset:0,activity,...extra});
const study=(id,x,y)=>[table('observatory-study-table:'+id,x,y),item('observatory-study:'+id,'journal',x,y,'observatory-study-table:'+id,'observatory-study',{study:id,offset:8})];
const door=(id,x,y,to,ax,ay)=>({id,kind:'doormat',x,y,solid:false,warp:{to,x:ax,y:ay,dir:'down'}});
const front=(id,x,y,to,ax,ay,big=false)=>art(id,big?'scholars-house-2story-a':'scholars-house-small',x,y,big?5:4,big?7:5,{doors:[{x:x+(big?2:1),y:y+(big?6:4),to,ax,ay,dir:'up'}]});
const inside=(id,w,h,objects,people=[])=>({name:OBSERVATORY_NAMES[id],districtId,w,h,interior:true,floor:'tile',start:{x:Math.floor(w/2),y:id==='roofstairs'?h-5:h-4,dir:'up'},ground:Array(h).fill('.'.repeat(w)),objects,people});
function ground(w,h,paths){const a=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x<2||y<2||x>=w-2||y>=h-2?'B':'.'));for(const[x,y,ww,hh]of paths)for(let dy=0;dy<hh;dy++)for(let dx=0;dx<ww;dx++)a[y+dy][x+dx]='p';return a.map(r=>r.join(''));}
export const OBSERVATORY_SPACES={
 observatorycourt:{name:OBSERVATORY_NAMES.observatorycourt,districtId,w:64,h:46,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:32,y:31,dir:'up'},boundaryOpenings:[{x:0,y:28,w:7,h:8},{x:57,y:28,w:7,h:8}],ground:ground(64,46,[[0,30,64,5],[28,13,8,27],[10,20,42,4],[10,14,4,20],[49,17,4,17],[23,24,19,13]]),objects:[
  front('observatory-stairs-front',29,7,'roofstairs',12,17,true),front('observatory-record-front',10,14,'observationrecords',13,16),front('observatory-workshop-front',49,14,'instrumentworkshop',12,14),front('observatory-lodging-front',49,29,'readerlodging',10,12),
  art('observatory-display','observatory-display',28,25,6,4,{activity:'observatory-publish'}),...study('observatorycourt',39,33),
  art('observatory-bench-west','scholars-bench',22,29,2),art('observatory-bench-east','scholars-bench',40,26,2),
  ...[[6,10],[20,7],[44,7],[57,22],[16,38],[45,40]].map(([x,y],i)=>({id:'observatory-palm:'+i,kind:'palm',x,y,w:2})),
  {id:'observatory-archive-path',kind:'exit',x:57,y:32,solid:false,requires:['observatoryPassed'],gateLabel:'The Archives',gateMessage:'Finish Hani’s Observatory word trial before following the eastern road to the Archives.',warp:{to:'archivegate',x:8,y:32,dir:'right'}},
  {id:'observatory-school-return',kind:'exit',x:4,y:32,solid:false,warp:{to:'scriptcourt',x:53,y:28,dir:'left'}},
 ],people:[{id:'haniobserver',x:32,y:30,dir:'left',activity:'observatory-master'}]},
 roofstairs:inside('roofstairs',24,22,[
  art('stairs-diagram','observatory-frame-aligned',3,4,4,3,{activity:'observatory-discover'}),
  art('roof-stairs-up','observatory-stair-flight',10,3,4,4,{solid:false,warp:{to:'observationroof',x:26,y:29,dir:'up'}}),
  table('hamza-study-table',16,11,{activity:'observatory-marks'}),item('hamza-study-page','observatory-question',16,11,'hamza-study-table','observatory-marks'),
  ...study('roofstairs',4,15),door('roofstairs-court-return',12,18,'observatorycourt',31,15),
 ],[{id:'ferialreader',x:18,y:12,dir:'left',activity:'observatory-marks'}]),
 observationroof:{name:OBSERVATORY_NAMES.observationroof,districtId,w:52,h:38,interior:false,floor:'roof',boundaryStyle:'parapet',start:{x:26,y:29,dir:'up'},ground:ground(52,38,[[2,2,48,34]]),objects:[
  ...Array.from({length:26},(_,i)=>[art('roof-north:'+i,'observatory-parapet',i*2,0,2),art('roof-south:'+i,'observatory-parapet',i*2,37,2)]).flat(),
  ...Array.from({length:18},(_,i)=>[art('roof-west:'+i,'observatory-parapet',0,1+i*2,2,2),art('roof-east:'+i,'observatory-parapet',50,1+i*2,2,2)]).flat(),
  ...[['star',10],['cloud',24],['lamp',38]].map(([id,x])=>art('observatory-view:'+id,'observatory-view-'+id,x,12,4,3,{activity:'observatory-view',observation:id})),
  art('roof-comparison-display','observatory-display',23,18,6,4,{activity:'observatory-talk'}),
  ...[[7,8],[44,8],[7,29],[44,29]].map(([x,y],i)=>({id:'roof-potted-plant:'+i,kind:'plant',x,y})),
  table('roof-report-table',24,24),item('roof-report-drawing','observatory-drawing',24,24,'roof-report-table','observatory-talk'),
  ...study('observationroof',35,26),art('roof-bench','scholars-bench',15,26,2),
  {id:'observation-roof-down',kind:'stairs-down',x:26,y:30,solid:false,warp:{to:'roofstairs',x:12,y:8,dir:'down'}},
 ],people:[{id:'munirreader',x:27,y:25,dir:'left',activity:'observatory-talk'}]},
 observationrecords:inside('observationrecords',26,20,[
  ...[3,19].map((x,i)=>({id:'observation-shelf:'+i,kind:'bookshelf',x,y:1,w:2})),
  ...[['star',5],['cloud',12],['lamp',19]].flatMap(([id,x])=>[table('observation-record-table:'+id,x,10,{activity:'observatory-records'}),item('observation-record:'+id,'observatory-drawing',x,10,'observation-record-table:'+id,'observatory-records')]),
  ...study('observationrecords',4,14),door('observatory-record-return',13,17,'observatorycourt',11,20),
 ],[{id:'sawsanscribe',x:14,y:12,dir:'up',activity:'observatory-records'}]),
 instrumentworkshop:inside('instrumentworkshop',24,18,[
  {id:'instrument-shelf',kind:'bookshelf',x:3,y:1,w:2},{id:'instrument-window',kind:'window',x:18,y:1},
  art('observation-comparison-frame','observatory-frame-covered',9,7,4,3,{activity:'observatory-prepare'}),
  ...study('instrumentworkshop',3,12),door('instrument-court-return',12,15,'observatorycourt',50,20),
 ],[{id:'ridamaker',x:14,y:10,dir:'left',activity:'observatory-prepare'}]),
 readerlodging:inside('readerlodging',20,16,[
  {id:'observer-lodging-window',kind:'window',x:4,y:1},{id:'observer-lodging-shelf',kind:'bookshelf',x:13,y:1,w:2},
  {id:'observer-lodging-bed',kind:'bed',x:14,y:5,w:2,h:3,word:'sarir'},
  table('observer-personal-table',4,7,{activity:'observatory-personal'}),item('observer-personal-drawing','observatory-drawing',4,7,'observer-personal-table','observatory-personal'),
  ...study('readerlodging',13,11),door('observer-lodging-return',10,13,'observatorycourt',50,35),
 ],[]),
};
