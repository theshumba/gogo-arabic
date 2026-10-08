// Shared native Camp placements. Language, audio and owner scene review remain pending.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
const district='bedouin_camp:welcome';
export const BEDOUIN_WELCOME_NAMES={welcomecircle:'The welcome circle',tentlane:'Tent Lane',hosttent:'The host’s tent',guesttent:'The guest tent',supplytent:'The supply tent',meetingshelter:'The meeting shelter'};
export const BEDOUIN_WELCOME_IDS=Object.fromEntries(['welcome-circle','tent-lane','host-tent','guest-tent','supply-tent','meeting-shelter'].map((slug,i)=>[Object.keys(BEDOUIN_WELCOME_NAMES)[i],district+':'+slug]));
export const BEDOUIN_WELCOME_CAST=[['suhayrwelcome','Suhayr','camp_suhayr'],['sahmhost','Sahm','camp_sahm'],['raniaguest','Rania','camp_rania'],['muniraguest','Munira','camp_munira'],['qudamamaker','Qudama','camp_qudama'],['nahlacustodian','Nahla','camp_nahla'],['firyalscribe','Firyal','camp_firyal']];
const builder='scripts/build-bedouin-welcome-assets.py';
export const BEDOUIN_WELCOME_ART=Object.fromEntries([
 ...['mudif','zaair','mashghul','mutab','mustaid','latif','tawil','wishah','description-card','introduction-card','name-card','welcome-record-open','welcome-record-ready','welcome-record-done','discovery-card'].map(id=>[id,{w:32,h:24,original:builder}]),
 ...['shade-loose','shade-working','shade-ready'].map(id=>[id,{w:144,h:64,original:builder}]),
 ...['rania','munira'].map(id=>['seated-'+id,{w:16,h:24,original:builder}]),
 ['working-qudama',{w:64,h:24,frames:4,original:builder}],
 ['welcome-banner',{w:32,h:64,original:builder}],['rest-bench',{w:48,h:32,original:builder}],['shade-post',{w:16,h:64,original:builder}],['pole-rack',{w:64,h:48,original:builder}],['cloth-rack',{w:64,h:48,original:builder}],['scarf-frame',{w:96,h:80,original:builder}],
 ...[['host-front',0],['guest-front',192],['supply-front',96],['lane-front',288]].map(([id,y])=>[id,{w:80,h:80,source:'public/assets/kenmi/militarycamp/military-tents.png',crop:[80,y,80,80],licence:'existing documented Kenmi militarycamp',inspected:'individual open tent frame; native size retained'}]),
].map(([id,meta])=>['camp-welcome-'+id,meta]));
const paths=(w,h,rects)=>nativePaths(w,h,rects).map(row=>row.replaceAll('p','='));
const study=(map,x,y)=>[table('camp-study-table:'+map,x,y),item('camp-study:'+map,'journal',x,y,'camp-study-table:'+map,'camp-welcome-study',{study:map})];
const front=(id,asset,x,y,to)=>art(id,'camp-welcome-'+asset,x,y,5,5,{word:'khayma',look:'Canvas supported by poles, with an open cloth doorway and a passing path.',doors:[{x:x+2,y:y+4,to,ax:13,ay:18,dir:'up'}]});
const person=(id,x,y,activity,extra={})=>({id,x,y,dir:'left',activity,...extra});
const rug=(id,x,y,colour='green',w=4,h=2)=>({id,kind:'rug',colour,x,y,w,h,ground:true,solid:false});
const worn=(id,x,y,w,h)=>({id,kind:'sand-patch',x,y,w,h,ground:true,solid:false});
const edge=(id,trees,rocks)=>[
 ...trees.map(([x,y],i)=>art(id+'-tree:'+i,'acacia',x,y,2,1)),
 ...rocks.map(([x,y],i)=>art(id+'-rock:'+i,'caravan-border-rock',x,y,2,1)),
];
const room=(id,floor,objects,people)=>({name:BEDOUIN_WELCOME_NAMES[id],districtId:district,w:28,h:22,interior:true,floor,nativeGroundLayers:true,start:{x:13,y:11,dir:'up'},ground:Array.from({length:22},(_,y)=>y<2||y===21?'#'.repeat(28):'#'+'.'.repeat(26)+'#'),objects,people});
export const BEDOUIN_WELCOME_STATIONS={
 maker:{person:'qudamamaker',home:{map:'tentlane',x:36,y:26,dir:'left'},site:{map:'meetingshelter',x:30,y:19,dir:'left'}},
 rania:{person:'raniaguest',home:{map:'guesttent',x:9,y:9,dir:'right'},seat:{map:'meetingshelter',x:24,y:19,dir:'up'}},
 munira:{person:'muniraguest',home:{map:'guesttent',x:18,y:9,dir:'left'},seat:{map:'meetingshelter',x:28,y:19,dir:'up'}},
};
export const BEDOUIN_WELCOME_SPACES={
 welcomecircle:{name:BEDOUIN_WELCOME_NAMES.welcomecircle,districtId:district,w:80,h:50,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:26,w:9,h:11},{x:71,y:26,w:9,h:11},{x:33,y:41,w:11,h:9}],start:{x:39,y:23,dir:'down'},ground:paths(80,50,[[0,29,80,5],[35,17,7,12],[35,29,6,21],[13,25,4,12],[56,27,4,10]]),objects:[
  worn('camp-arrival-rest-ground',8,24,16,14),
  {id:'camp-welcome-worn-ring',kind:'sand-patch',x:27,y:20,w:27,h:14,ground:true,solid:false,look:'A worn gathering ring, clear between the host tent and the onward paths.'},
  worn('camp-welcome-route-ground',54,27,14,11),
  front('camp-host-front','host-front',35,16,'hosttent'),
  table('camp-welcome-record-table',37,24),item('camp-welcome-record','camp-welcome-welcome-record-open',37,24,'camp-welcome-record-table','camp-welcome-start'),
  rug('camp-circle-left-mat',29,25,'green'),rug('camp-circle-right-mat',46,25,'red'),
  ...[34,43].map((x,i)=>art('camp-welcome-banner:'+i,'camp-welcome-welcome-banner',x,25,1,1)),
  art('camp-circle-left-bench','camp-welcome-rest-bench',29,29,3,1),art('camp-circle-right-bench','camp-welcome-rest-bench',46,29,3,1),
  {id:'camp-circle-water-stand',kind:'storage-shelf',x:46,y:33,w:2},
  {id:'camp-circle-water-jar',kind:'waterjar',x:46,y:33,on:'camp-circle-water-stand',look:'Water rests on a raised stand for visitors.'},
  ...study('welcomecircle',34,34),
  {id:'camp-arrival-rest-shade-floor',kind:'sand-patch',x:11,y:26,w:7,h:3,ground:true,solid:false,shape:'rect',tone:'clothShadeGround'},
  art('camp-arrival-rest-roof','camp-welcome-shade-ready',10,25,9,1),
  art('camp-arrival-rest-post-left','camp-welcome-shade-post',10,28),art('camp-arrival-rest-post-right','camp-welcome-shade-post',18,28),
  art('camp-arrival-rest-bench','camp-welcome-rest-bench',12,28,3,1,{activity:'camp-welcome-rest',look:'Rest after the road. Being tired and being ready can change, so ask rather than guess.'}),
  table('camp-arrival-notes-table',14,35),item('camp-arrival-notes','camp-welcome-introduction-card',14,35,'camp-arrival-notes-table','camp-welcome-personal'),
  {id:'camp-arrival-water-stand',kind:'storage-shelf',x:21,y:32,w:2},
  {id:'camp-arrival-water-jar',kind:'waterjar',x:21,y:32,on:'camp-arrival-water-stand',activity:'camp-welcome-water'},
  art('camp-onward-banner','camp-welcome-welcome-banner',58,28),
  table('camp-route-notes-table',59,34),item('camp-route-notes','camp-welcome-name-card',59,34,'camp-route-notes-table','camp-welcome-route-notes',{look:'The green guest tent and blue supply tent are east. The meeting shelter is south. Colours help find a tent, but do not identify a person.'}),
  ...edge('camp-circle',[[7,24],[23,27],[23,18],[52,18],[26,38],[50,38],[64,30],[62,13],[13,13]],[[5,16],[20,11],[30,10],[49,10],[70,20],[69,40],[16,43],[57,43]]),
  exit('camp-farmland-return',4,31,'camproad',77,31,'left'),exit('camp-lane-path',75,31,'tentlane',7,30,'right'),exit('camp-shelter-path',38,46,'meetingshelter',25,7,'down'),
 ],people:[person('suhayrwelcome',40,24,'camp-welcome-start')]},
 tentlane:{name:BEDOUIN_WELCOME_NAMES.tentlane,districtId:district,w:72,h:46,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:25,w:9,h:11},{x:29,y:37,w:11,h:9},{x:63,y:25,w:9,h:11}],start:{x:31,y:20,dir:'up'},ground:paths(72,46,[[0,28,72,7],[13,18,45,7],[17,13,4,22],[44,20,7,15],[31,24,6,22],[50,30,5,8]]),objects:[
  worn('camp-scarf-comparison-ground',10,10,14,12),worn('camp-lane-reading-ground',47,29,16,11),
  front('camp-guest-front','guest-front',27,14,'guesttent'),front('camp-supply-front','supply-front',39,13,'supplytent'),
  art('camp-pole-rack','camp-welcome-pole-rack',32,25,4,3,{activity:'camp-welcome-maker',look:'The maker’s bundled poles rest in a low supported rack.'}),
  art('camp-scarf-comparison-frame','camp-welcome-scarf-frame',13,12,6,1,{activity:'camp-welcome-reading',reading:'scarves',look:'Two green scarves hang from the supported frame. One is long and one is short; their shared colour is not enough to tell them apart.'}),
  table('camp-scarf-notes-table',19,16),item('camp-scarf-notes','camp-welcome-description-card',19,16,'camp-scarf-notes-table','camp-welcome-reading',{reading:'scarves'}),
  art('camp-quiet-reading-bench','camp-welcome-rest-bench',52,32,3,1,{activity:'camp-welcome-rest',look:'A quiet place to read after the gathering, away from the maker’s passing aisle.'}),
  table('camp-quiet-reading-table',55,35),item('camp-quiet-reading-notes','journal',55,35,'camp-quiet-reading-table','camp-welcome-reading',{reading:'availability'}),
  rug('camp-quiet-reading-mat',50,35),
  ...study('tentlane',40,28),
  ...edge('camp-lane',[[9,12],[11,20],[54,29],[61,36],[18,38],[48,8]],[[7,8],[24,7],[56,10],[62,19],[60,23],[7,39],[46,40]]),
  art('camp-herds-road-board','camp-welcome-welcome-banner',64,29,1,1,{activity:'camp-welcome-herds-road',look:'The two marked herd lanes continue east. Finish Sahm’s welcome trial before taking that road.'}),
  exit('camp-herds-road',68,31,'herdgate',7,28,'right',{requires:['farmlandMasterPassed','campWelcomePassed'],requiresMasterPage:'farmland',gateMessage:'Pass Sahm’s welcome trial before following the herd road east.',pageGateMessage:'Collect Akram’s fourth manuscript page before following the herd road.'}),
  exit('camp-circle-return',4,30,'welcomecircle',72,31,'left'),exit('camp-lane-shelter-path',34,42,'meetingshelter',7,25,'right'),
 ],people:[person('qudamamaker',36,26,'camp-welcome-maker')]},
 hosttent:room('hosttent','woven-red',[
  rug('camp-host-mat',9,6,'red',8,3),
  table('camp-host-description-table',12,6),item('camp-host-description-card','camp-welcome-description-card',12,6,'camp-host-description-table','camp-welcome-host'),
  table('camp-host-name-table',5,12),item('camp-host-name-card','camp-welcome-name-card',5,12,'camp-host-name-table','camp-welcome-names'),
  ...study('hosttent',20,12),door('camp-host-return',13,20,'welcomecircle',37,22),
 ],[person('sahmhost',15,6,'camp-welcome-host')]),
 guesttent:{...room('guesttent','woven-green',[
  rug('camp-guest-rania-mat',5,6,'green'),rug('camp-guest-munira-mat',17,6,'red'),
  table('camp-guest-rania-table',5,8),item('camp-rania-reading','journal',5,8,'camp-guest-rania-table','camp-welcome-guest',{personId:'raniaguest'}),
  table('camp-guest-munira-table',20,8),item('camp-munira-reading','journal',20,8,'camp-guest-munira-table','camp-welcome-guest',{personId:'muniraguest'}),
  table('camp-guest-introduction-table',12,12),item('camp-guest-introduction-card','camp-welcome-introduction-card',12,12,'camp-guest-introduction-table','camp-welcome-personal'),
  ...study('guesttent',20,13),door('camp-guest-return',13,20,'tentlane',29,20),
 ],[person('raniaguest',9,9,'camp-welcome-guest',{guestId:'rania',dir:'right'}),person('muniraguest',18,9,'camp-welcome-guest',{guestId:'munira'})]),start:{x:13,y:14,dir:'up'}},
 supplytent:room('supplytent','woven-blue',[
  art('camp-cloth-rack','camp-welcome-cloth-rack',8,5,4,3,{activity:'camp-welcome-custodian',look:'Folded cloth rests on a raised rack, separate from the water stand.'}),
  {id:'camp-water-stand',kind:'storage-shelf',x:19,y:5,w:2},
  {id:'camp-water-jar',kind:'waterjar',x:19,y:5,on:'camp-water-stand',activity:'camp-welcome-water'},
  table('camp-supply-description-table',12,12),item('camp-supply-description-card','camp-welcome-description-card',12,12,'camp-supply-description-table','camp-welcome-reading'),
  ...study('supplytent',21,13),door('camp-supply-return',13,20,'tentlane',41,19),
 ],[person('nahlacustodian',13,8,'camp-welcome-custodian')]),
 meetingshelter:{name:BEDOUIN_WELCOME_NAMES.meetingshelter,districtId:district,w:64,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:20,y:0,w:11,h:9},{x:0,y:20,w:9,h:11}],start:{x:26,y:20,dir:'up'},ground:paths(64,44,[[22,0,7,28],[0,22,44,7],[19,14,19,16],[20,30,24,5],[39,11,4,23],[10,24,4,12]]),objects:[
  worn('camp-shelter-reading-ground',36,9,13,10),worn('camp-shelter-return-ground',7,29,13,10),
  {id:'camp-shade-floor',kind:'sand-patch',x:22,y:17,w:7,h:3,ground:true,solid:false,shape:'rect',tone:'clothShadeGround',look:'The shaded floor between the canopy’s supported corners.'},
  art('camp-meeting-shade','camp-welcome-shade-loose',21,16,9,1,{activity:'camp-welcome-shade',look:'The loose side of the cloth shade needs its maker; seats stay clear beneath it.'}),
  art('camp-meeting-post-left','camp-welcome-shade-post',21,19,1,1),art('camp-meeting-post-right','camp-welcome-shade-post',29,19,1,1,{activity:'camp-welcome-shade'}),
  rug('camp-meeting-rania-seat',22,18,'green'),rug('camp-meeting-munira-seat',26,18,'red'),
  table('camp-meeting-record-table',34,24),item('camp-meeting-record','camp-welcome-welcome-record-ready',34,24,'camp-meeting-record-table','camp-welcome-report'),
  ...study('meetingshelter',35,30),table('camp-discovery-table',43,34),item('camp-discovery-card','camp-welcome-discovery-card',43,34,'camp-discovery-table','camp-welcome-discovery'),
  art('camp-shelter-reading-bench','camp-welcome-rest-bench',40,12,3,1,{activity:'camp-welcome-rest',look:'You can see the meeting shade from this quiet reading place. Its maker works only after agreeing to help.'}),
  table('camp-shelter-reading-table',40,15),item('camp-shelter-reading-notes','camp-welcome-discovery-card',40,15,'camp-shelter-reading-table','camp-welcome-reading',{reading:'agreement'}),
  rug('camp-shelter-return-mat',10,33,'red'),
  table('camp-shelter-return-table',14,35),item('camp-shelter-return-notes','camp-welcome-welcome-record-open',14,35,'camp-shelter-return-table','camp-welcome-return'),
  ...edge('camp-shelter',[[16,16],[35,14],[43,27],[15,33],[38,10],[47,12],[7,32],[17,37],[51,35]],[[8,10],[15,7],[34,6],[53,18],[57,29],[29,38],[44,39]]),
  exit('camp-shelter-circle-return',25,4,'welcomecircle',38,43,'up'),exit('camp-shelter-lane-return',4,25,'tentlane',34,39,'up'),
 ],people:[person('firyalscribe',37,24,'camp-welcome-report')]},
};
