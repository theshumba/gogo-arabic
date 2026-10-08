// Construction definitions only. Registration, saves and playable Camp access remain separate work.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
const district='bedouin_camp:welcome';
export const BEDOUIN_WELCOME_NAMES={welcomecircle:'The welcome circle',tentlane:'Tent Lane',hosttent:'The host’s tent',guesttent:'The guest tent',supplytent:'The supply tent',meetingshelter:'The meeting shelter'};
export const BEDOUIN_WELCOME_IDS=Object.fromEntries(['welcome-circle','tent-lane','host-tent','guest-tent','supply-tent','meeting-shelter'].map((slug,i)=>[Object.keys(BEDOUIN_WELCOME_NAMES)[i],district+':'+slug]));
export const BEDOUIN_WELCOME_CAST=[['suhayrwelcome','Suhayr','camp_suhayr'],['sahmhost','Sahm','camp_sahm'],['raniaguest','Rania','camp_rania'],['muniraguest','Munira','camp_munira'],['qudamamaker','Qudama','camp_qudama'],['nahlacustodian','Nahla','camp_nahla'],['firyalscribe','Firyal','camp_firyal']];
const builder='scripts/build-bedouin-welcome-assets.py';
export const BEDOUIN_WELCOME_ART=Object.fromEntries([
 ...['mudif','zaair','mashghul','mutab','mustaid','latif','tawil','wishah','description-card','introduction-card','name-card','welcome-record-open','welcome-record-ready','welcome-record-done','discovery-card'].map(id=>[id,{w:32,h:24,original:builder}]),
 ...['shade-loose','shade-working','shade-ready'].map(id=>[id,{w:144,h:64,original:builder}]),
 ['welcome-banner',{w:32,h:64,original:builder}],['rest-bench',{w:48,h:32,original:builder}],['shade-post',{w:16,h:64,original:builder}],['pole-rack',{w:64,h:48,original:builder}],['cloth-rack',{w:64,h:48,original:builder}],
 ...[['host-front',0],['guest-front',192],['supply-front',96],['lane-front',288]].map(([id,y])=>[id,{w:80,h:80,source:'public/assets/kenmi/militarycamp/military-tents.png',crop:[80,y,80,80],licence:'existing documented Kenmi militarycamp',inspected:'individual open tent frame; native size retained'}]),
].map(([id,meta])=>['camp-welcome-'+id,meta]));
const paths=(w,h,rects)=>nativePaths(w,h,rects).map(row=>row.replaceAll('p','='));
const study=(map,x,y)=>[table('camp-study-table:'+map,x,y),item('camp-study:'+map,'journal',x,y,'camp-study-table:'+map,'camp-welcome-study',{study:map})];
const front=(id,asset,x,y,to)=>art(id,'camp-welcome-'+asset,x,y,5,5,{word:'khayma',look:'Canvas supported by poles, with an open cloth doorway and a passing path.',doors:[{x:x+2,y:y+4,to,ax:13,ay:18,dir:'up'}]});
const person=(id,x,y,activity,extra={})=>({id,x,y,dir:'left',activity,...extra});
const rug=(id,x,y,colour='green',w=4,h=2)=>({id,kind:'rug',colour,x,y,w,h,ground:true,solid:false});
const room=(id,floor,objects,people)=>({name:BEDOUIN_WELCOME_NAMES[id],districtId:district,w:28,h:22,interior:true,floor,nativeGroundLayers:true,start:{x:13,y:11,dir:'up'},ground:Array.from({length:22},(_,y)=>y<2||y===21?'#'.repeat(28):'#'+'.'.repeat(26)+'#'),objects,people});
export const BEDOUIN_WELCOME_STATIONS={
 maker:{person:'qudamamaker',home:{map:'tentlane',x:36,y:26,dir:'left'},site:{map:'meetingshelter',x:30,y:19,dir:'left'}},
 rania:{person:'raniaguest',home:{map:'guesttent',x:9,y:9,dir:'right'},seat:{map:'meetingshelter',x:24,y:19,dir:'up'}},
 munira:{person:'muniraguest',home:{map:'guesttent',x:18,y:9,dir:'left'},seat:{map:'meetingshelter',x:28,y:19,dir:'up'}},
};
export const BEDOUIN_WELCOME_SPACES={
 welcomecircle:{name:BEDOUIN_WELCOME_NAMES.welcomecircle,districtId:district,w:80,h:50,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:26,w:9,h:11},{x:71,y:26,w:9,h:11},{x:33,y:41,w:11,h:9}],start:{x:39,y:23,dir:'down'},ground:paths(80,50,[[0,29,80,5],[35,17,7,12],[35,29,6,21]]),objects:[
  {id:'camp-welcome-worn-ring',kind:'sand-patch',x:27,y:20,w:27,h:14,ground:true,solid:false,look:'A worn gathering ring, clear between the host tent and the onward paths.'},
  front('camp-host-front','host-front',35,16,'hosttent'),
  table('camp-welcome-record-table',37,24),item('camp-welcome-record','camp-welcome-welcome-record-open',37,24,'camp-welcome-record-table','camp-welcome-start'),
  rug('camp-circle-left-mat',29,25,'green'),rug('camp-circle-right-mat',46,25,'red'),
  ...[34,43].map((x,i)=>art('camp-welcome-banner:'+i,'camp-welcome-welcome-banner',x,25,1,1)),
  art('camp-circle-left-bench','camp-welcome-rest-bench',29,29,3,1),art('camp-circle-right-bench','camp-welcome-rest-bench',46,29,3,1),
  {id:'camp-circle-water-stand',kind:'storage-shelf',x:46,y:33,w:2},
  {id:'camp-circle-water-jar',kind:'waterjar',x:46,y:33,on:'camp-circle-water-stand',look:'Water rests on a raised stand for visitors.'},
  ...study('welcomecircle',34,34),
  ...[[23,18],[52,18],[26,38],[50,38]].map(([x,y],i)=>art('camp-circle-shade:'+i,'acacia',x,y,2,1)),
  exit('camp-lane-path',75,31,'tentlane',7,30,'right'),exit('camp-shelter-path',38,46,'meetingshelter',25,7,'down'),
 ],people:[person('suhayrwelcome',40,24,'camp-welcome-start')]},
 tentlane:{name:BEDOUIN_WELCOME_NAMES.tentlane,districtId:district,w:72,h:46,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:25,w:9,h:11},{x:29,y:37,w:11,h:9}],start:{x:31,y:20,dir:'up'},ground:paths(72,46,[[0,28,61,7],[13,18,45,7],[17,20,7,15],[44,20,7,15],[31,24,6,22]]),objects:[
  front('camp-guest-front','guest-front',27,14,'guesttent'),front('camp-supply-front','supply-front',39,13,'supplytent'),
  art('camp-pole-rack','camp-welcome-pole-rack',32,25,4,3,{activity:'camp-welcome-maker',look:'The maker’s bundled poles rest in a low supported rack.'}),
  ...study('tentlane',40,28),art('camp-lane-acacia','acacia',11,20,2,1),art('camp-lane-rock','caravan-border-rock',60,23,2,1),
  exit('camp-circle-return',4,30,'welcomecircle',72,31,'left'),exit('camp-lane-shelter-path',34,42,'meetingshelter',7,25,'right'),
 ],people:[person('qudamamaker',36,26,'camp-welcome-maker')]},
 hosttent:room('hosttent','woven-red',[
  rug('camp-host-mat',9,6,'red',8,3),
  table('camp-host-description-table',12,6),item('camp-host-description-card','camp-welcome-description-card',12,6,'camp-host-description-table','camp-welcome-host'),
  table('camp-host-name-table',5,12),item('camp-host-name-card','camp-welcome-name-card',5,12,'camp-host-name-table','camp-welcome-names'),
  ...study('hosttent',20,12),door('camp-host-return',13,20,'welcomecircle',37,22),
 ],[person('sahmhost',15,6,'camp-welcome-host')]),
 guesttent:room('guesttent','woven-green',[
  rug('camp-guest-rania-mat',5,6,'green'),rug('camp-guest-munira-mat',17,6,'red'),
  table('camp-guest-rania-table',5,8),item('camp-rania-reading','journal',5,8,'camp-guest-rania-table','camp-welcome-guest',{personId:'raniaguest'}),
  table('camp-guest-munira-table',20,8),item('camp-munira-reading','journal',20,8,'camp-guest-munira-table','camp-welcome-guest',{personId:'muniraguest'}),
  table('camp-guest-introduction-table',12,12),item('camp-guest-introduction-card','camp-welcome-introduction-card',12,12,'camp-guest-introduction-table','camp-welcome-personal'),
  ...study('guesttent',20,13),door('camp-guest-return',13,20,'tentlane',29,20),
 ],[person('raniaguest',9,9,'camp-welcome-guest',{guestId:'rania'}),person('muniraguest',18,9,'camp-welcome-guest',{guestId:'munira'})]),
 supplytent:room('supplytent','woven-blue',[
  art('camp-cloth-rack','camp-welcome-cloth-rack',8,5,4,3,{activity:'camp-welcome-custodian',look:'Folded cloth rests on a raised rack, separate from the water stand.'}),
  {id:'camp-water-stand',kind:'storage-shelf',x:19,y:5,w:2},
  {id:'camp-water-jar',kind:'waterjar',x:19,y:5,on:'camp-water-stand',activity:'camp-welcome-water'},
  table('camp-supply-description-table',12,12),item('camp-supply-description-card','camp-welcome-description-card',12,12,'camp-supply-description-table','camp-welcome-reading'),
  ...study('supplytent',21,13),door('camp-supply-return',13,20,'tentlane',41,19),
 ],[person('nahlacustodian',13,8,'camp-welcome-custodian')]),
 meetingshelter:{name:BEDOUIN_WELCOME_NAMES.meetingshelter,districtId:district,w:64,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:20,y:0,w:11,h:9},{x:0,y:20,w:9,h:11}],start:{x:26,y:20,dir:'up'},ground:paths(64,44,[[22,0,7,28],[0,22,44,7],[19,14,19,16],[20,30,24,5]]),objects:[
  {id:'camp-shade-floor',kind:'sand-patch',x:22,y:17,w:7,h:3,ground:true,solid:false,shape:'rect',tone:'clothShadeGround',look:'The shaded floor between the canopy’s supported corners.'},
  art('camp-meeting-shade','camp-welcome-shade-loose',21,16,9,1,{activity:'camp-welcome-shade',look:'The loose side of the cloth shade needs its maker; seats stay clear beneath it.'}),
  art('camp-meeting-post-left','camp-welcome-shade-post',21,19,1,1),art('camp-meeting-post-right','camp-welcome-shade-post',29,19,1,1,{activity:'camp-welcome-shade'}),
  rug('camp-meeting-rania-seat',22,18,'green'),rug('camp-meeting-munira-seat',26,18,'red'),
  table('camp-meeting-record-table',34,24),item('camp-meeting-record','camp-welcome-welcome-record-ready',34,24,'camp-meeting-record-table','camp-welcome-report'),
  ...study('meetingshelter',35,30),table('camp-discovery-table',43,34),item('camp-discovery-card','camp-welcome-discovery-card',43,34,'camp-discovery-table','camp-welcome-discovery'),
  ...[[16,16],[38,16],[43,27],[15,33]].map(([x,y],i)=>art('camp-shelter-acacia:'+i,'acacia',x,y,2,1)),
  exit('camp-shelter-circle-return',25,4,'welcomecircle',38,43,'up'),exit('camp-shelter-lane-return',4,25,'tentlane',34,39,'up'),
 ],people:[person('firyalscribe',37,24,'camp-welcome-report')]},
};
