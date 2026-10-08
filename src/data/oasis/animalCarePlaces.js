// Connected native animal-care places. Qualified/native and owner review remain pending.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths as paths} from './nativePlaceTools.js';
const district='farmland:animals';
export const ANIMAL_CARE_NAMES={keepersyard:'The keeper’s yard',pastureroute:'The pasture route',animalfeedstore:'The feed store',animalstable:'The stable',animalcareroom:'The care room',keeperhome:'The keeper’s home'};
export const ANIMAL_CARE_IDS=Object.fromEntries(['keepers-yard','pasture-route','feed-store','stable','care-room','keeper-home'].map((slug,i)=>[Object.keys(ANIMAL_CARE_NAMES)[i],district+':'+slug]));
export const ANIMAL_CARE_CAST=[['yahyaheadkeeper','Yahya','animal_yahya'],['sumayyaherder','Sumayya','animal_sumayya'],['aymanfeedkeeper','Ayman','animal_ayman'],['dawudstablekeeper','Dawud','animal_dawud'],['ruqayyarepairer','Ruqayya','animal_ruqayya'],['lubnahouseholder','Lubna','animal_lubna']];
const builder='scripts/build-animal-care-assets.py';
export const ANIMAL_CARE_ART={
 ...Object.fromEntries([
  ...['raai','maraa','riaya','araa','uslih','ulahiz','uballigh','muslah','family-person-place','family-action-care','family-repair-action','family-repair-result','card-care','card-repair','discovery-note'].map(id=>[id,32,24]),
  ...['plan-open','plan-water','plan-done','water-store-0','water-store-1','water-store-2','tool-bench-0','tool-bench-1'].map(id=>[id,80,48]),
  ['trough-low',240,48],['trough-full',240,48],['gate-broken',64,48],['gate-repaired',64,48],['grass-patch',192,128],['pasture-sign',32,48],['held-water',8,11],['held-kit',12,10],
 ].map(([id,w,h])=>['animal-care-'+id,{w,h,original:builder,...(id.startsWith('trough-')?{frames:3}:{})}])),
 ...Object.fromEntries(['sheep','cow'].map(animal=>['animal-care-'+animal+'-idle',{w:64,h:32,builder,existing:`public/assets/kenmi/base/animals/${animal}/${animal}-01.png`,nativeCells:[[0,0,32,32],[32,0,32,32]],licence:'existing Kenmi commercial record; web-use confirmation pending'}])),
 ...Object.fromEntries([['ghanam','sheep'],['baqara','cow']].map(([id,animal])=>['animal-care-'+id,{w:32,h:32,builder,existing:`public/assets/kenmi/base/animals/${animal}/${animal}-01.png`,nativeCells:[[0,0,32,32]],licence:'existing Kenmi commercial record; web-use confirmation pending'}])),
};
export const ANIMAL_CARE_GRIPS=Object.fromEntries(['down','left','right','up'].map(dir=>[dir,[0,1,2,3].map(frame=>({x:dir==='left'?-4:dir==='right'?10:dir==='up'?-3:5,y:dir==='up'?8:12,layer:dir==='up'?'behind':'front',frame}))]));
export const ANIMAL_CARE_KIT_GRIPS=Object.fromEntries(Object.entries(ANIMAL_CARE_GRIPS).map(([dir,frames])=>[dir,frames.map(g=>({...g,x:dir==='up'?-8:dir==='left'?-8:dir==='right'?9:1,y:dir==='up'?13:11}))]));
export const ANIMAL_CARE_WORKER_STATIONS={
 water:{person:'sumayyaherder',home:{map:'pastureroute',x:37,y:23,dir:'left'},source:{map:'animalfeedstore',x:12,y:10,dir:'left'},site:{map:'pastureroute',x:37,y:23,dir:'left'}},
 gate:{person:'ruqayyarepairer',home:{map:'animalcareroom',x:12,y:10,dir:'left'},source:{map:'animalcareroom',x:12,y:10,dir:'left'},site:{map:'animalstable',x:14,y:18,dir:'up'}},
};
const study=(map,x,y)=>[table('animal-care-study-table:'+map,x,y),item('animal-care-study:'+map,'journal',x,y,'animal-care-study-table:'+map,'animal-care-study',{study:map})];
const fence=(id,x,y,w,h,gapX,gapW=4)=>[
 {id:id+':back',kind:'fence-horizontal',x,y,w,h:1,ground:true},
 {id:id+':left',kind:'fence-vertical',x,y:y+1,w:1,h:h-2,ground:true},
 {id:id+':right',kind:'fence-vertical',x:x+w-1,y:y+1,w:1,h:h-2,ground:true},
 {id:id+':front-left',kind:'fence-horizontal',x,y:y+h-1,w:gapX-x,h:1,ground:true},
 {id:id+':front-right',kind:'fence-horizontal',x:gapX+gapW,y:y+h-1,w:x+w-gapX-gapW,h:1,ground:true},
];
const front=(id,x,y,to)=>art(id,'scholars-house-2story-a',x,y,5,7,{look:ANIMAL_CARE_NAMES[to]+'. A clear doorway leads to its supported work space.',doors:[{x:x+2,y:y+6,to,ax:to==='animalstable'?16:14,ay:to==='animalstable'?20:13,dir:'up'}]});
const animal=(id,kind,x,y)=>art(id,'animal-care-'+kind+'-idle',x,y,2,1,{frames:2,animated:true,frameMs:640,look:'An existing native Kenmi '+kind+' idles inside its fenced space. No health judgement is inferred.'});
const home=(id,objects,people,w=30,h=24)=>({name:ANIMAL_CARE_NAMES[id],districtId:district,w,h,interior:true,floor:'wood',start:{x:id==='animalstable'?16:14,y:id==='animalstable'?18:12,dir:'up'},ground:Array(h).fill('.'.repeat(w)),objects,people});
export const ANIMAL_CARE_SPACES={
 keepersyard:{name:ANIMAL_CARE_NAMES.keepersyard,districtId:district,w:72,h:48,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:25,w:9,h:10},{x:63,y:25,w:9,h:10}],start:{x:32,y:23,dir:'up'},ground:paths(72,48,[[0,28,72,6],[25,12,20,27],[10,12,48,6],[10,36,48,6]]),objects:[
  front('animal-care-feed-front',12,5,'animalfeedstore'),front('animal-care-care-front',49,5,'animalcareroom'),front('animal-care-stable-front',49,23,'animalstable'),front('animal-care-home-front',12,33,'keeperhome'),
  ...fence('animal-care-working-yard',25,14,20,14,32,6),art('animal-care-plan-board','animal-care-plan-open',28,18,5,3,{activity:'animal-care-plan'}),...study('keepersyard',39,22),
  ...fence('animal-care-familiar-pen',9,21,12,10,14,4),art('animal-care-camel','caravan-camel',11,24,3,2,{look:'A familiar camel rests in the feed-store pen.'}),art('animal-care-horse','caravan-horse',17,25,2,1,{look:'A familiar native horse stands within the fenced pen.'}),
  ...[[21,10],[46,10],[46,37],[24,39]].map(([x,y],i)=>art('animal-care-yard-shade:'+i,'acacia',x,y,2,1,{look:'Shade borders the dry service squares.'})),
  exit('animal-care-orchard-return',4,30,'fruitpath',68,36,'left'),exit('animal-care-pasture-path',67,30,'pastureroute',7,30,'right'),
 ],people:[{id:'yahyaheadkeeper',x:34,y:22,dir:'left',activity:'animal-care-plan'}]},
 pastureroute:{name:ANIMAL_CARE_NAMES.pastureroute,districtId:district,w:76,h:48,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:25,w:9,h:11},{x:67,y:33,w:9,h:10}],start:{x:37,y:25,dir:'up'},ground:paths(76,48,[[0,28,62,7],[18,12,42,6],[18,36,58,5],[32,15,8,22]]),objects:[
  ...[[25,15],[36,15],[25,23],[36,23]].map(([x,y],i)=>art('animal-care-grass:'+i,'animal-care-grass-patch',x,y,12,8,{ground:true,solid:false})),
  ...fence('animal-care-sheep-pen',23,13,29,20,33,7),animal('animal-care-sheep:left','sheep',27,20),animal('animal-care-sheep:back','sheep',43,24),animal('animal-care-sheep:right','sheep',46,26),
  art('animal-care-trough','animal-care-trough-low',32,21,5,3,{frames:3,animated:true,frameMs:320,activity:'animal-care-condition',inspection:'sheep-trough',case:'water',look:'Water stays within the trough rim. Its current level is a visible fictional condition.'}),
  art('animal-care-pasture-sign','animal-care-pasture-sign',20,31,2,3,{activity:'animal-care-observe',inspection:'pasture-sign'}),
  table('animal-care-discovery-table',16,20),item('animal-care-discovery','animal-care-discovery-note',16,20,'animal-care-discovery-table','animal-care-discover'),
  ...study('pastureroute',43,35),exit('animal-care-yard-return',4,30,'keepersyard',64,30,'left'),
  exit('farm-workshops-arrival-path',71,38,'workshopcourt',7,30,'right',{requires:['animalCarePassed'],requiresMasterPage:'desert_marketplace',gateLabel:'Farm Workshops',pageGateMessage:'Collect the third manuscript page before following the workshop road.',gateMessage:'Pass Yahya’s Animal care word trial before following the workshop road.'}),
 ],people:[{id:'sumayyaherder',x:37,y:23,dir:'left',activity:'animal-care-worker',case:'water'}]},
 animalfeedstore:home('animalfeedstore',[
  art('animal-care-feed-window','window',13,1,2,2),art('animal-care-feed-rack','bookshelf',22,1,2,2,{look:'Straw and rope have a raised storage shelf.'}),
  art('animal-care-water-store','animal-care-water-store-2',5,9,5,3,{activity:'animal-care-source',inspection:'water-store',case:'water',supply:'water-jar'}),
  table('animal-care-feed-table',19,9),item('animal-care-feed-rope','caravan-rope',19,9,'animal-care-feed-table','animal-care-study',{study:'animalfeedstore'}),
  ...study('animalfeedstore',19,15),door('animal-care-feed-return',14,17,'keepersyard',14,13),
 ],[{id:'aymanfeedkeeper',x:14,y:10,dir:'left',activity:'animal-care-return',returnId:'store'}]),
 animalstable:home('animalstable',[
  art('animal-care-stable-window','window',23,1,2,2),art('animal-care-stable-shelf','bookshelf',24,4,2,2,{look:'Folded gear stays on its wall shelf.'}),
  ...fence('animal-care-cow-pen',4,4,14,13,9,4),animal('animal-care-cow','cow',8,14),
  art('animal-care-stable-gate','animal-care-gate-broken',9,16,4,1,{activity:'animal-care-condition',inspection:'stable-gate',case:'gate',look:'The latch changes after repair; the full gate remains closed and solid.'}),
  {id:'animal-care-cow-inspection',kind:'fence-horizontal',x:14,y:16,w:2,h:1,ground:true,activity:'animal-care-observe',inspection:'cow-pen',look:'The cow remains behind the intact pen fence.'},
  ...study('animalstable',23,12),door('animal-care-stable-return',14,19,'keepersyard',51,31),
 ],[{id:'dawudstablekeeper',x:19,y:17,dir:'left',activity:'animal-care-return',returnId:'stable'}],34,26),
 animalcareroom:home('animalcareroom',[
  art('animal-care-care-window','window',13,1,2,2),art('animal-care-care-shelf','bookshelf',22,1,2,2,{look:'Tools have assigned supported places.'}),
  art('animal-care-repair-bench','animal-care-tool-bench-1',5,9,5,3,{activity:'animal-care-source',inspection:'repair-bench',case:'gate',supply:'repair-kit'}),
  ...study('animalcareroom',19,14),door('animal-care-care-return',14,17,'keepersyard',51,13),
 ],[{id:'ruqayyarepairer',x:12,y:10,dir:'left',activity:'animal-care-worker',case:'gate'}]),
 keeperhome:home('keeperhome',[
  art('animal-care-home-bed','bed',5,2,2,3),art('animal-care-home-window','window',13,1,2,2),art('animal-care-home-wardrobe','wardrobe',22,2,2,2),
  table('animal-care-reading-table',8,10),item('animal-care-family-cards','animal-care-family-person-place',8,10,'animal-care-reading-table','animal-care-reading'),
  table('animal-care-personal-table',19,10),item('animal-care-personal-card','animal-care-card-care',19,10,'animal-care-personal-table','animal-care-personal'),
  ...study('keeperhome',19,15),door('animal-care-home-return',14,17,'keepersyard',14,41),
 ],[{id:'lubnahouseholder',x:14,y:10,dir:'left',activity:'animal-care-reading'}]),
};
