// Shared native Workshop placements for guarded maker/player work and stills.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths as paths} from './nativePlaceTools.js';
const district='farmland:workshops';
export const FARM_WORKSHOPS_NAMES={workshopcourt:'The workshop court',millroute:'The mill route',farmmill:'The mill',farmjoinery:'The joinery',workshopseedstore:'The workshop seed store',apprenticehome:'The apprentice’s home'};
export const FARM_WORKSHOPS_IDS=Object.fromEntries(['workshop-court','mill-route','mill','joinery','seed-store','apprentice-home'].map((slug,i)=>[Object.keys(FARM_WORKSHOPS_NAMES)[i],district+':'+slug]));
export const FARM_WORKSHOPS_CAST=[['sadiqcoordinator','Sadiq','workshop_sadiq'],['marwanmiller','Marwan','workshop_marwan'],['imranjoiner','Imran','workshop_imran'],['samiraseedkeeper','Samira','workshop_samira'],['bushraroutekeeper','Bushra','workshop_bushra'],['nuhapprentice','Nuh','workshop_nuh']];
const builder='scripts/build-farm-workshops-assets.py';
export const FARM_WORKSHOPS_ART=Object.fromEntries([
 ...['qamh','mathana','tahhan','najjar','lawh','siniyya','akhiran','athhan','ujahhiz','jahiz','before-wheat','after-flour','before-boards','after-tray','card-mill','card-joinery','discovery-note'].map(id=>[id,32,24]),
 ...['plan-open','plan-mill','plan-done','wheat-stock-1','wheat-stock-2','plank-rack-2','plank-rack-4','flour-delivery-0','flour-delivery-1','tray-delivery-0','tray-delivery-1'].map(id=>[id,80,48]),
 ...['mill','joinery'].flatMap(id=>['empty','input','working-1','working-2','output','collected'].map(stage=>[id+'-station-'+stage,96,64])),
 ['mill-front',64,128],['mill-sails',512,128,4],['route-sign',32,48],
 ['held-wheat',10,12],['held-flour',10,12],['held-planks',20,7],['held-tray',18,10],
].map(([id,w,h,frames])=>['farm-workshops-'+id,{w,h,original:builder,...(frames?{frames}:{})}]));
export const FARM_WORKSHOPS_GRIPS=Object.fromEntries(['wheat','flour','planks','tray'].map(item=>[item,Object.fromEntries(['down','left','right','up'].map(dir=>[dir,[0,1,2,3].map(frame=>({x:dir==='left'?(item==='planks'?-15:-7):dir==='right'?10:dir==='up'?-6:(item==='planks'?-2:2),y:dir==='up'?11:13,layer:dir==='up'?'behind':'front',frame}))]))]));
export const FARM_WORKSHOPS_MAKER_STATIONS={
 mill:{person:'marwanmiller',home:{map:'farmmill',x:14,y:12,dir:'left'},site:{map:'farmmill',x:11,y:12,dir:'left'}},
 joinery:{person:'imranjoiner',home:{map:'farmjoinery',x:14,y:12,dir:'left'},site:{map:'farmjoinery',x:11,y:12,dir:'left'}},
};
const study=(map,x,y)=>[table('farm-workshops-study-table:'+map,x,y),item('farm-workshops-study:'+map,'journal',x,y,'farm-workshops-study-table:'+map,'farm-workshops-study',{study:map})];
const front=(id,x,y,to)=>art(id,'scholars-house-2story-a',x,y,5,7,{look:FARM_WORKSHOPS_NAMES[to]+'. The doorway has its own clear arrival square.',doors:[{x:x+2,y:y+6,to,ax:16,ay:18,dir:'up'}]});
const home=(id,objects,people,w=34,h=26)=>({name:FARM_WORKSHOPS_NAMES[id],districtId:district,w,h,interior:true,floor:'wood',start:{x:id==='apprenticehome'?12:10,y:15,dir:'up'},ground:Array(h).fill('.'.repeat(w)),objects,people});
const station=(id,caseId,x,y)=>art(id,'farm-workshops-'+caseId+'-station-empty',x,y,6,4,{activity:'farm-workshops-station',inspection:caseId==='mill'?'mill-table':'joinery-bench',case:caseId,look:'Inputs rest on the left supported work surface; the finished output has a separate right-hand place.'});
export const FARM_WORKSHOPS_SPACES={
 workshopcourt:{name:FARM_WORKSHOPS_NAMES.workshopcourt,districtId:district,w:76,h:48,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:25,w:9,h:11},{x:67,y:25,w:9,h:11},{x:67,y:37,w:9,h:11}],start:{x:35,y:25,dir:'up'},ground:paths(76,48,[[0,28,76,7],[11,12,52,6],[11,36,52,6],[26,14,23,26],[39,39,37,5]]),objects:[
  front('farm-workshops-joinery-front',11,5,'farmjoinery'),front('farm-workshops-store-front',56,5,'workshopseedstore'),front('farm-workshops-home-front',56,33,'apprenticehome'),
  art('farm-workshops-plan-board','farm-workshops-plan-open',29,20,5,3,{activity:'farm-workshops-plan'}),
  art('farm-workshops-flour-receiving-table','farm-workshops-flour-delivery-0',41,21,5,3,{activity:'farm-workshops-deliver',inspection:'flour-receiving-table',case:'mill'}),...study('workshopcourt',25,29),
  ...[[22,9],[50,9],[17,37],[48,39]].map(([x,y],i)=>art('farm-workshops-court-shade:'+i,'acacia',x,y,2,1,{look:'Shade borders the open service paths.'})),
  exit('harvest-arrival-path',71,41,'harvestgreen',7,31,'right',{requires:['farmWorkshopsPassed'],requiresMasterPage:'desert_marketplace',gateLabel:'Harvest',pageGateMessage:'Collect the third manuscript page before following the Harvest road.',gateMessage:'Pass Sadiq’s Farm Workshops word trial before following the Harvest road.'}),
  exit('farm-workshops-animal-return',4,30,'pastureroute',68,38,'left'),exit('farm-workshops-mill-path',71,30,'millroute',7,30,'right'),
 ],people:[{id:'sadiqcoordinator',x:35,y:22,dir:'left',activity:'farm-workshops-plan'}]},
 millroute:{name:FARM_WORKSHOPS_NAMES.millroute,districtId:district,w:80,h:48,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:25,w:9,h:11}],start:{x:53,y:16,dir:'right'},ground:paths(80,48,[[0,28,67,7],[19,22,48,7],[51,18,12,15],[15,36,48,5]]),objects:[
  art('farm-workshops-mill-front','farm-workshops-mill-front',54,17,4,5,{look:'A narrow timber mill with a tall shaft holds the turning sails above its clear doorway.',doors:[{x:56,y:21,to:'farmmill',ax:16,ay:18,dir:'up'}]}),
  art('farm-workshops-mill-sails','farm-workshops-mill-sails',52,10,8,8,{frames:4,animated:true,frameMs:520,solid:false,look:'Native pixel sails turn on the mill’s supported shaft.'}),
  art('farm-workshops-route-sign','farm-workshops-route-sign',38,29,2,3,{activity:'farm-workshops-study',study:'millroute'}),
  table('farm-workshops-discovery-table',22,24),item('farm-workshops-discovery','farm-workshops-discovery-note',22,24,'farm-workshops-discovery-table','farm-workshops-discover'),
  ...study('millroute',48,35),...[[17,20],[30,39],[65,22],[66,38]].map(([x,y],i)=>art('farm-workshops-route-tree:'+i,'acacia',x,y,2,1)),
  exit('farm-workshops-court-return',4,30,'workshopcourt',68,30,'left'),
 ],people:[{id:'bushraroutekeeper',x:42,y:31,dir:'left',activity:'farm-workshops-return',returnId:'court'}]},
 farmmill:home('farmmill',[
  art('farm-workshops-mill-window','window',15,1,2,2),art('farm-workshops-mill-shelf','bookshelf',25,2,2,2,{look:'Old order notes rest on the wall shelf.'}),
  station('farm-workshops-mill-station','mill',5,10),...study('farmmill',24,13),door('farm-workshops-mill-return',16,19,'millroute',56,23),
 ],[{id:'marwanmiller',x:14,y:12,dir:'left',activity:'farm-workshops-maker',case:'mill'}]),
 farmjoinery:home('farmjoinery',[
  art('farm-workshops-joinery-window','window',15,1,2,2),art('farm-workshops-plank-rack','farm-workshops-plank-rack-4',5,3,5,3,{activity:'farm-workshops-source',inspection:'plank-rack',case:'joinery'}),
  station('farm-workshops-joinery-station','joinery',5,10),...study('farmjoinery',24,13),door('farm-workshops-joinery-return',16,19,'workshopcourt',13,13),
 ],[{id:'imranjoiner',x:14,y:12,dir:'left',activity:'farm-workshops-maker',case:'joinery'}]),
 workshopseedstore:home('workshopseedstore',[
  art('farm-workshops-store-window','window',15,1,2,2),art('farm-workshops-store-shelf','bookshelf',26,2,2,2,{look:'Seeds rest on raised shelves, apart from the wheat parcels.'}),
  art('farm-workshops-wheat-stock','farm-workshops-wheat-stock-2',5,8,5,3,{activity:'farm-workshops-source',inspection:'wheat-stock',case:'mill'}),
  art('farm-workshops-tray-receiving-table','farm-workshops-tray-delivery-0',22,8,5,3,{activity:'farm-workshops-deliver',inspection:'tray-receiving-table',case:'joinery'}),
  ...study('workshopseedstore',22,15),door('farm-workshops-store-return',16,19,'workshopcourt',58,13),
 ],[{id:'samiraseedkeeper',x:14,y:10,dir:'left',activity:'farm-workshops-return',returnId:'store'}]),
 apprenticehome:home('apprenticehome',[
  art('farm-workshops-home-bed','bed',5,2,2,3),art('farm-workshops-home-window','window',15,1,2,2),art('farm-workshops-home-wardrobe','wardrobe',25,2,2,2),
  table('farm-workshops-reading-table',8,10),item('farm-workshops-sequence-cards','farm-workshops-before-wheat',8,10,'farm-workshops-reading-table','farm-workshops-reading'),
  table('farm-workshops-personal-table',23,10),item('farm-workshops-personal-card','farm-workshops-card-mill',23,10,'farm-workshops-personal-table','farm-workshops-personal'),
  ...study('apprenticehome',23,15),door('farm-workshops-home-return',16,19,'workshopcourt',58,41),
 ],[{id:'nuhapprentice',x:16,y:10,dir:'left',activity:'farm-workshops-reading'}]),
};
