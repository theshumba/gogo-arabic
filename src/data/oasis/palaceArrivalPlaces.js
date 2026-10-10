import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
export const PALACE_ARRIVAL_DISTRICT_ID='royal_palace:petition_court';
export const PALACE_ARRIVAL_NAMES={palaceArrivalGate:'The Palace reception gate',palaceArrivalCourt:'The petition forecourt',palaceArrivalRegister:'The petition register room',palaceArrivalLibrary:'The library request office',palaceArrivalGarden:'The garden request court',palaceArrivalAudit:'The account review room'};
export const PALACE_ARRIVAL_IDS=Object.fromEntries(Object.keys(PALACE_ARRIVAL_NAMES).map(id=>[id,PALACE_ARRIVAL_DISTRICT_ID+':'+id]));
export const PALACE_ARRIVAL_CAST=[['palaceArrivalNadir','Nadir','palace_arrival_nadir'],['palaceArrivalLayla','Layla','palace_arrival_layla'],['palaceArrivalRima','Rima','palace_arrival_rima'],['palaceArrivalSalim','Salim','palace_arrival_salim'],['palaceArrivalHana','Hana','palace_arrival_hana'],['palaceArrivalSami','Sami','palace_arrival_sami']];
const person=(id,x,y,activity)=>({id,x,y,dir:'left',activity:'palace-arrival-'+activity});
const paths=(w,h,rows)=>nativePaths(w,h,rows).map(r=>r.replaceAll('p','='));
const card=(id,x,y,asset,activity,extra={})=>[table(id+'-table',x,y),item(id+'-card','palaceArrival-'+asset,x,y,id+'-table','palace-arrival-'+activity,extra)];
const study=(id,x,y)=>card(id+'-study',x,y,'study','study',{study:id});
const room=(id,objects,people)=>({name:PALACE_ARRIVAL_NAMES[id],districtId:PALACE_ARRIVAL_DISTRICT_ID,w:32,h:28,interior:true,floor:'mountain-stone',nativeGroundLayers:true,start:{x:16,y:24,dir:'up'},ground:Array.from({length:28},(_,y)=>y<2||y===27?'#'.repeat(32):'#'+'.'.repeat(30)+'#'),objects,people});
const front=(id,x,y,to)=>art(id,'palaceArrival-office',x,y,6,3,{doors:[{x:x+3,y:y+2,to,ax:16,ay:24,dir:'up'}]});
export const PALACE_ARRIVAL_SPACES={
 palaceArrivalGate:{name:PALACE_ARRIVAL_NAMES.palaceArrivalGate,districtId:PALACE_ARRIVAL_DISTRICT_ID,w:72,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'parapet',nativeGroundLayers:true,start:{x:36,y:35,dir:'up'},ground:paths(72,48,[[33,4,7,40],[24,23,24,8]]),objects:[
  art('palaceArrival-gate-arch','palaceArrival-gate',32,28,8,2,{solid:false}),art('palaceArrival-gate-west','palaceArrival-column',32,29,1,1),art('palaceArrival-gate-east','palaceArrival-column',39,29,1,1),...study('palaceArrivalGate',32,25),art('palaceArrival-gate-bench','ridge-arrival-bench',42,30,3,1,{activity:'palace-arrival-rest'}),
  exit('palaceArrival-coastal-return',36,43,'coastal-scholar-return-pending',0,0,'down',{requiresIntegration:true,normalRequiresPage:'coastal_port'}),exit('palaceArrival-forecourt-path',36,5,'palaceArrivalCourt',40,30,'up'),
 ],people:[person('palaceArrivalNadir',38,32,'gatekeeper')]},
 palaceArrivalCourt:{name:PALACE_ARRIVAL_NAMES.palaceArrivalCourt,districtId:PALACE_ARRIVAL_DISTRICT_ID,w:80,h:56,interior:false,floor:'mountain-stone',boundaryStyle:'parapet',nativeGroundLayers:true,start:{x:40,y:30,dir:'up'},ground:paths(80,56,[[37,16,7,37],[7,29,66,8],[22,23,35,8],[22,35,35,9]]),objects:[
  art('palaceArrival-chancery-facade','palaceArrival-facade',32,18,16,3,{doors:[{x:40,y:20,to:'palaceArrivalRegister',ax:16,ay:24,dir:'up'}],look:'The first court opens into a working register room. No throne audience or decision is awarded.'}),
  art('palaceArrival-column-west','palaceArrival-column',34,27,1,1),art('palaceArrival-column-east','palaceArrival-column',46,27,1,1),...card('palaceArrival-petition-one',34,32,'petition','petitions',{petition:'one'}),...card('palaceArrival-petition-two',44,32,'petition','petitions',{petition:'two'}),...study('palaceArrivalCourt',48,39),
  front('palaceArrival-library-front',14,27,'palaceArrivalLibrary'),front('palaceArrival-audit-front',59,27,'palaceArrivalAudit'),exit('palaceArrival-garden-path',74,33,'palaceArrivalGarden',32,29,'right'),exit('palaceArrival-gate-return',40,51,'palaceArrivalGate',36,8,'down'),
 ],people:[person('palaceArrivalLayla',38,29,'petitioner')]},
 palaceArrivalRegister:room('palaceArrivalRegister',[
  ...card('palaceArrival-old-register',11,9,'old-register','inspect'),...card('palaceArrival-correction',19,9,'amendment','correction'),...card('palaceArrival-first-form',11,15,'routing-form','file-first'),...card('palaceArrival-second-form',19,15,'routing-form','file-second'),...study('palaceArrivalRegister',24,21),{id:'palaceArrival-register-shelf',kind:'bookshelf',x:4,y:4,w:2},door('palaceArrival-register-return',16,26,'palaceArrivalCourt',40,21),
 ],[person('palaceArrivalRima',15,12,'clerk')]),
 palaceArrivalLibrary:room('palaceArrivalLibrary',[
  ...card('palaceArrival-library-receipt',11,10,'blank-receipt','library-reading'),...study('palaceArrivalLibrary',20,17),{id:'palaceArrival-library-shelf',kind:'bookshelf',x:5,y:4,w:2},art('palaceArrival-library-bench','ridge-arrival-bench',6,20,3,1,{activity:'palace-arrival-rest'}),door('palaceArrival-library-return',16,26,'palaceArrivalCourt',17,30),
 ],[person('palaceArrivalSalim',14,12,'library-keeper')]),
 palaceArrivalGarden:{name:PALACE_ARRIVAL_NAMES.palaceArrivalGarden,districtId:PALACE_ARRIVAL_DISTRICT_ID,w:64,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'parapet',nativeGroundLayers:true,start:{x:32,y:29,dir:'right'},ground:paths(64,48,[[3,23,50,8],[23,17,11,21]]),objects:[
  art('palaceArrival-garden-fountain','palaceArrival-fountain',35,21,4,3,{look:'A restrained stone basin sits off the walking axis.'}),...card('palaceArrival-garden-receipt',27,23,'blank-receipt','garden-reading'),...study('palaceArrivalGarden',19,32),art('palaceArrival-garden-bench','ridge-arrival-bench',34,33,3,1,{activity:'palace-arrival-rest'}),art('palaceArrival-garden-door-example','palaceArrival-door-sample',44,27,2,1,{look:'The supported door diagram shows the request. No new door has actually been built.'}),exit('palaceArrival-garden-return',4,26,'palaceArrivalCourt',71,33,'left'),
 ],people:[person('palaceArrivalHana',28,27,'garden-officer')]},
 palaceArrivalAudit:room('palaceArrivalAudit',[
  ...card('palaceArrival-summary',11,10,'summary','summary-reading'),...study('palaceArrivalAudit',20,17),{id:'palaceArrival-audit-shelf',kind:'bookshelf',x:24,y:4,w:2},door('palaceArrival-audit-return',16,26,'palaceArrivalCourt',62,30),
 ],[person('palaceArrivalSami',15,13,'assessor')]),
};
export const PALACE_ARRIVAL_OFFICES={library:{map:'palaceArrivalLibrary',person:'palaceArrivalSalim',receipt:'palaceArrival-library-receipt-card'},garden:{map:'palaceArrivalGarden',person:'palaceArrivalHana',receipt:'palaceArrival-garden-receipt-card'}};
export const PALACE_ARRIVAL_RETURNS=Object.fromEntries(PALACE_ARRIVAL_CAST.map(([id])=>[id,id]));
