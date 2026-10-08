// Shared native Herds placements. Composition and language review remain pending.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
const district='bedouin_camp:herds';
export const BEDOUIN_HERDS_NAMES={herdgate:'The herd gate',grazingroute:'The grazing route',keeperstent:'The keeper’s tent',feedshelter:'The feed shelter',waterstop:'The water stop',resttent:'The rest tent'};
export const BEDOUIN_HERDS_IDS=Object.fromEntries(['herd-gate','grazing-route','keepers-tent','feed-shelter','water-stop','rest-tent'].map((slug,i)=>[Object.keys(BEDOUIN_HERDS_NAMES)[i],district+':'+slug]));
export const BEDOUIN_HERDS_CAST=[['rafiherdkeeper','Rafi','herds_rafi'],['sahlaherder','Sahla','herds_sahla'],['anisfeedkeeper','Anis','herds_anis'],['suadwaterkeeper','Suad','herds_suad'],['burhanroutescribe','Burhan','herds_burhan'],['madihahost','Madiha','herds_madiha']];
const builder='scripts/build-bedouin-herds-assets.py';
export const BEDOUIN_HERDS_ART=Object.fromEntries([
 ...['marker-triangle','marker-square'].map(id=>[id,{w:32,h:64,original:builder}]),
 ...['route-slip','group-record-open','group-record-done','keeper-notice','comparison-card'].map(id=>[id,{w:32,h:24,original:builder}]),
 ['route-board',{w:48,h:64,original:builder}],['feed-rack-full',{w:64,h:48,original:builder}],['feed-rack-used',{w:64,h:48,original:builder}],
 ...['empty','full','used'].map(id=>['trough-'+id,{w:80,h:32,original:builder}]),
 ...['near-card','far-card','similar-card','different-card','follow-card'].map(id=>[id,{w:32,h:24,original:builder}]),
 ['held-feed',{w:13,h:16,original:builder,derive:'feed-rack-full',nativeCrop:[2,2,13,16]}],
 ['group-image',{w:96,h:32,source:'public/assets/kenmi/desert/animals/camel/camel-1.png',crop:[0,0,96,32],licence:'existing documented Kenmi desert animals; web-use confirmation pending'}],
 // Inspected native 48x32 cells. Row 1 is six side-facing walking poses.
 ...['left','right'].flatMap(dir=>[['camel-idle-'+dir,{w:96,h:32,source:'public/assets/kenmi/desert/animals/camel/camel-1.png',crop:[0,0,96,32],flipCells:dir==='right',cellWidth:48,frames:2,licence:'existing documented Kenmi desert animals'}],['camel-walk-'+dir,{w:288,h:32,source:'public/assets/kenmi/desert/animals/camel/camel-1.png',crop:[0,32,288,32],flipCells:dir==='right',cellWidth:48,frames:6,licence:'existing documented Kenmi desert animals'}]]),
].map(([id,meta])=>['camp-herds-'+id,meta]));
export const BEDOUIN_HERDS_FEED_GRIPS=Object.fromEntries(['down','left','right','up'].map(dir=>[dir,[0,1,2,3].map(frame=>({x:dir==='left'?-7:dir==='right'?9:dir==='up'?-6:10,y:dir==='up'?8:9,layer:dir==='up'?'behind':'front',frame}))]));
const paths=(w,h,rects)=>nativePaths(w,h,rects).map(row=>row.replaceAll('p','='));
const person=(id,x,y,activity,dir='left')=>({id,x,y,dir,activity});
const rug=(id,x,y,w=4,h=2,colour='green')=>({id,kind:'rug',x,y,w,h,colour,ground:true,solid:false});
const study=(map,x,y)=>[table('herds-study-table:'+map,x,y),item('herds-study:'+map,'journal',x,y,'herds-study-table:'+map,'camp-herds-study',{study:map})];
const front=(id,asset,x,y,to)=>art(id,'camp-welcome-'+asset,x,y,5,5,{look:'An open canvas doorway beside the passing aisle.',doors:[{x:x+2,y:y+4,to,ax:13,ay:18,dir:'up'}]});
const edge=(id,trees,rocks)=>[...trees.map(([x,y],i)=>art(id+'-tree:'+i,'acacia',x,y,2,1)),...rocks.map(([x,y],i)=>art(id+'-rock:'+i,'caravan-border-rock',x,y,2,1))];
const room=(id,floor,objects,people)=>({name:BEDOUIN_HERDS_NAMES[id],districtId:district,w:28,h:22,interior:true,floor,nativeGroundLayers:true,start:{x:13,y:12,dir:'up'},ground:Array.from({length:22},(_,y)=>y<2||y===21?'#'.repeat(28):'#'+'.'.repeat(26)+'#'),objects,people});
// Three feet squares per camel, six squares between anchors. No vertical animal poses.
export const BEDOUIN_HERDS_GROUPS={
 tree:{marker:'triangle',landmark:'tree',home:{map:'grazingroute',x:26,y:20,dir:'right'},water:{map:'waterstop',x:30,y:20,dir:'right'},members:['herds-tree-front','herds-tree-back']},
 rock:{marker:'square',landmark:'rock',home:{map:'grazingroute',x:26,y:30,dir:'right'},water:{map:'waterstop',x:30,y:30,dir:'right'},members:['herds-rock-front','herds-rock-back']},
};
export const BEDOUIN_HERDS_STATIONS={keeper:{person:'rafiherdkeeper',home:{map:'herdgate',x:27,y:25,dir:'left'}},herder:{person:'sahlaherder',home:{map:'grazingroute',x:35,y:14,dir:'left'},source:{map:'feedshelter',x:8,y:9,dir:'up'}},waterkeeper:{person:'suadwaterkeeper',home:{map:'waterstop',x:43,y:25,dir:'left'}}};
// The camel's last three-square source footprint and first destination footprint.
// Each entity crosses independently; the tail does not jump with its leader.
export const BEDOUIN_HERDS_TRANSFERS=Object.fromEntries(Object.entries(BEDOUIN_HERDS_GROUPS).map(([id,g])=>[id,{from:{map:'grazingroute',x:76,y:g.home.y,dir:'right'},to:{map:'waterstop',x:4,y:g.home.y,dir:'right'}}]));
export const herdCamel=(id,x,y,dir='right',pose='idle')=>art(id,'camp-herds-camel-'+pose+'-'+dir,x,y,3,1,{frames:pose==='idle'?2:6,animated:false,frameMs:267,word:'jamal',herdMember:true,activity:'camp-herds-animal',look:'The group’s mark and position identify this familiar camel.'});
const laneFence=(id,x,y,w)=>[{id:id+':back',kind:'fence-horizontal',x,y:y-3,w,h:1,ground:true},{id:id+':front',kind:'fence-horizontal',x,y:y+3,w,h:1,ground:true}];
export const BEDOUIN_HERDS_SPACES={
 herdgate:{name:BEDOUIN_HERDS_NAMES.herdgate,districtId:district,w:60,h:42,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:24,w:9,h:10},{x:51,y:22,w:9,h:13}],start:{x:26,y:25,dir:'up'},ground:paths(60,42,[[0,26,60,7],[14,13,33,7],[24,19,7,10],[10,17,5,14],[41,17,5,16]]),objects:[
  front('herds-keeper-front','host-front',23,13,'keeperstent'),front('herds-feed-front','supply-front',9,12,'feedshelter'),front('herds-rest-front','guest-front',40,11,'resttent'),
  {id:'herds-gate-worn-centre',kind:'sand-patch',x:20,y:20,w:18,h:13,ground:true,solid:false},
  art('herds-gate-triangle','camp-herds-marker-triangle',22,23,2,1,{activity:'camp-herds-compare',word:'muthallath'}),art('herds-gate-square','camp-herds-marker-square',30,23,2,1,{activity:'camp-herds-compare',word:'murabba'}),
  table('herds-request-table',26,23),item('herds-request-record','camp-herds-group-record-open',26,23,'herds-request-table','camp-herds-plan'),
  art('herds-gate-route-board','camp-herds-route-board',45,28,3,1,{activity:'camp-herds-route',look:'Two horizontal lanes lead east. Their green marks differ in shape and their groups stand by different landmarks.'}),
  ...study('herdgate',34,31),...edge('herds-gate',[[18,16],[37,18],[8,24],[47,35]],[[6,9],[17,7],[38,7],[52,13],[17,36],[35,37]]),
  exit('herds-gate-welcome-return',4,28,'tentlane',65,31,'left'),
  exit('herds-gate-weavers-road',55,32,'weaverscourt',7,27,'right',{requires:['campWelcomePassed','campHerdsPassed'],requiresMasterPage:'farmland',gateLabel:'the Weavers court',pageGateMessage:'Collect Akram’s fourth manuscript page before taking the Weavers road.',gateMessage:'Pass Sahm’s welcome trial and Rafi’s Herds trial before taking the Weavers road.'}),
  exit('herds-gate-route',55,28,'grazingroute',7,25,'right'),
 ],people:[person('rafiherdkeeper',27,25,'camp-herds-plan')]},
 grazingroute:{name:BEDOUIN_HERDS_NAMES.grazingroute,districtId:district,w:80,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:19,w:9,h:13},{x:71,y:16,w:9,h:20}],start:{x:28,y:25,dir:'up'},ground:paths(80,44,[[0,23,80,5],[12,18,68,5],[12,28,68,5],[32,11,8,26],[9,13,53,3]]),objects:[
  ...laneFence('herds-tree-lane',12,20,54),...laneFence('herds-rock-lane',12,30,54),
  art('herds-tree-marker','camp-herds-marker-triangle',24,16,2,1,{activity:'camp-herds-observe',group:'tree',word:'alama'}),art('herds-rock-marker','camp-herds-marker-square',24,26,2,1,{activity:'camp-herds-observe',group:'rock',word:'alama'}),
  art('herds-tree-landmark','acacia',30,16,2,1,{activity:'camp-herds-observe',group:'tree',word:'shajara',look:'The triangle group is close to this tree. The tree is outside the camel lane.'}),
  art('herds-rock-landmark','caravan-border-rock',30,28,2,1,{activity:'camp-herds-observe',group:'rock',word:'sakhra',look:'The square group stands behind this rock when viewed from the south.'}),
  ...Object.entries(BEDOUIN_HERDS_GROUPS).flatMap(([,g])=>g.members.map((id,i)=>herdCamel(id,g.home.x-i*6,g.home.y))),
  table('herds-route-notes-table',33,12),item('herds-route-notes','camp-herds-route-slip',33,12,'herds-route-notes-table','camp-herds-confirm'),
  art('herds-route-east-board','camp-herds-route-board',68,25,3,1,{activity:'camp-herds-route'}),
  ...study('grazingroute',48,36),...edge('herds-route',[[8,12],[44,8],[61,12],[69,38]],[[20,8],[29,8],[53,8],[72,10],[8,37],[26,38],[42,39],[60,38]]),
  exit('herds-route-gate-return',4,25,'herdgate',52,28,'left'),exit('herds-route-water-path',75,25,'waterstop',7,25,'right'),
 ],people:[person('sahlaherder',35,14,'camp-herds-worker')]},
 keeperstent:room('keeperstent','woven-red',[
  rug('herds-keeper-mat',9,6,8,3,'red'),
  table('herds-keeper-confirm-table',12,6),item('herds-keeper-confirm','camp-herds-comparison-card',12,6,'herds-keeper-confirm-table','camp-herds-confirm'),
  art('herds-keeper-board','camp-herds-route-board',5,8,3,1,{activity:'camp-herds-route'}),
  table('herds-keeper-discovery-table',19,12),item('herds-keeper-discovery','camp-herds-keeper-notice',19,12,'herds-keeper-discovery-table','camp-herds-discover'),
  ...study('keeperstent',6,15),door('herds-keeper-return',13,20,'herdgate',25,19),
 ],[person('burhanroutescribe',15,8,'camp-herds-confirm')]),
 feedshelter:room('feedshelter','woven-blue',[
  art('herds-feed-rack','camp-herds-feed-rack-full',6,6,4,3,{activity:'camp-herds-supply',look:'Tied feed bundles rest on the raised rack. Sahla takes one for the agreed group.'}),
  art('herds-rope-rack','camp-welcome-pole-rack',19,6,4,3,{look:'The spare poles remain on their rack, away from the doorway.'}),
  table('herds-feed-record-table',11,12),item('herds-feed-record','camp-herds-group-record-open',11,12,'herds-feed-record-table','camp-herds-supply'),
  ...study('feedshelter',20,14),door('herds-feed-return',13,20,'herdgate',11,18),
 ],[person('anisfeedkeeper',13,8,'camp-herds-supply')]),
 waterstop:{name:BEDOUIN_HERDS_NAMES.waterstop,districtId:district,w:56,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:16,w:9,h:20}],start:{x:31,y:25,dir:'up'},ground:paths(56,44,[[0,23,48,5],[0,18,34,5],[0,28,34,5],[40,13,6,23]]),objects:[
  ...laneFence('herds-water-tree-lane',11,20,22),...laneFence('herds-water-rock-lane',11,30,22),
  art('herds-water-triangle','camp-herds-marker-triangle',34,17,2,1,{activity:'camp-herds-observe',group:'tree'}),art('herds-water-square','camp-herds-marker-square',34,27,2,1,{activity:'camp-herds-observe',group:'rock'}),
  art('herds-water-tree-trough','camp-herds-trough-full',34,20,5,2,{activity:'camp-herds-water',group:'tree',word:'maa',look:'The water is enclosed by this supported trough. Sahla tends the agreed group here.'}),
  art('herds-water-rock-trough','camp-herds-trough-full',34,30,5,2,{activity:'camp-herds-water',group:'rock',word:'maa'}),
  {id:'herds-water-reserve-stand',kind:'storage-shelf',x:44,y:18,w:2},{id:'herds-water-reserve-jar',kind:'waterjar',x:44,y:18,on:'herds-water-reserve-stand',activity:'camp-herds-supply'},
  table('herds-water-report-table',41,24),item('herds-water-report','camp-herds-group-record-open',41,24,'herds-water-report-table','camp-herds-report'),
  art('herds-water-bench','camp-welcome-rest-bench',43,34,3,1,{activity:'camp-herds-return'}),...study('waterstop',37,37),
  ...edge('herds-water',[[42,12],[47,30],[18,38]],[[8,10],[22,8],[36,8],[49,17],[48,39],[30,39]]),
  exit('herds-water-route-return',4,25,'grazingroute',72,25,'left'),
 ],people:[person('suadwaterkeeper',43,25,'camp-herds-report')]},
 resttent:room('resttent','woven-green',[
  rug('herds-rest-long-mat',5,7,7,3),rug('herds-rest-short-mat',18,7,4,2,'red'),
  art('herds-rest-bench','camp-welcome-rest-bench',5,6,3,1,{activity:'camp-herds-rest'}),
  table('herds-rest-return-table',18,11),item('herds-rest-return-notes','camp-herds-keeper-notice',18,11,'herds-rest-return-table','camp-herds-return'),
  ...study('resttent',6,15),door('herds-rest-return',13,20,'herdgate',42,17),
 ],[person('madihahost',15,8,'camp-herds-return')]),
};
