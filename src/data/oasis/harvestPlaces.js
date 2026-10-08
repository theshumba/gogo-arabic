// Shared native work placements: homes, distinct service sides and supported stock surfaces.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths as paths} from './nativePlaceTools.js';
const district='farmland:harvest';
export const HARVEST_NAMES={harvestgreen:'The harvest green',harvestfieldroute:'The field route',harvestbarn:'The assembly barn',harvestkitchen:'The communal kitchen',seedlibrary:'The seed library',camproad:'The camp road'};
export const HARVEST_IDS=Object.fromEntries(['harvest-green','field-route','assembly-barn','communal-kitchen','seed-library','camp-road'].map((slug,i)=>[Object.keys(HARVEST_NAMES)[i],district+':'+slug]));
export const HARVEST_CAST=[['fathicoordinator','Fathi','harvest_fathi'],['hamzagrower','Hamza','harvest_hamza'],['munawarcarrier','Munawar','harvest_munawar'],['maimunacook','Maimuna','harvest_maimuna'],['rafaseedlibrarian','Rafa','harvest_rafa'],['tammamroutekeeper','Tammam','harvest_tammam'],['akramfarmscholar','Akram','harvest_akram']];
export const HARVEST_ART=Object.fromEntries([
 ...['hasad','khutta','fariq','taawun','taqsim','mawsim','sayf','shita','rabiSeason','kharif','usaaid','usharik','antahi','ataawan','family-noun','family-action','before-gathering','after-gathering','card-gather','card-carry','card-prepare','discovery-note','folio-empty','folio-page'].map(id=>[id,32,24]),
 ...['plan-open','plan-assigned','plan-done',...Array.from({length:4},(_,i)=>'field-counter-'+i),...Array.from({length:4},(_,i)=>'barn-counter-'+i),'reserve-0','reserve-1','meal-counter-0','meal-counter-2','preparation-empty','preparation-raw','preparation-working','preparation-ready','serving-0','serving-2'].map(id=>[id,80,48]),
 ['ready-stock-3',112,64],['ready-stock-0',112,64],['planted-row',112,64],['barn-front',128,112],['route-sign',32,48],['held-produce-3',16,12],['held-produce-2',16,12],
].map(([id,w,h])=>['farm-harvest-'+id,{w,h,original:'scripts/build-harvest-assets.py'}]));
export const HARVEST_WORKER_GRIPS=Object.fromEntries(['down','left','right','up'].map(dir=>[dir,[0,1,2,3].map(frame=>({x:dir==='left'?-9:dir==='right'?9:dir==='up'?-5:1,y:dir==='up'?10:12,layer:dir==='up'?'behind':'front',frame}))]));
export const HARVEST_WORKER_STATIONS={
 coordinator:{person:'fathicoordinator',home:{map:'harvestgreen',x:39,y:25,dir:'left'},site:{map:'harvestgreen',x:39,y:25,dir:'left'}},
 grower:{person:'hamzagrower',home:{map:'harvestfieldroute',x:18,y:24,dir:'up'},site:{map:'harvestfieldroute',x:18,y:23,dir:'up'}},
 carrier:{person:'munawarcarrier',home:{map:'harvestfieldroute',x:23,y:28,dir:'left'},site:{map:'harvestfieldroute',x:21,y:28,dir:'left'},barn:{map:'harvestbarn',x:18,y:11,dir:'left'},meal:{map:'harvestbarn',x:21,y:11,dir:'right'},kitchen:{map:'harvestkitchen',x:15,y:12,dir:'up'}},
 cook:{person:'maimunacook',home:{map:'harvestkitchen',x:21,y:11,dir:'left'},site:{map:'harvestkitchen',x:18,y:11,dir:'left'},serving:{map:'harvestkitchen',x:18,y:16,dir:'left'}},
};
const worker=role=>({id:HARVEST_WORKER_STATIONS[role].person,...HARVEST_WORKER_STATIONS[role].home,activity:'harvest-role',role});
const study=(map,x,y)=>[table('harvest-study-table:'+map,x,y),item('harvest-study:'+map,'journal',x,y,'harvest-study-table:'+map,'harvest-study',{study:map})];
const front=(id,x,y,to)=>art(id,'scholars-house-2story-a',x,y,5,7,{look:HARVEST_NAMES[to]+', with a clear doorway and passing path.',doors:[{x:x+2,y:y+6,to,ax:16,ay:18,dir:'up'}]});
const room=(id,objects,people)=>({name:HARVEST_NAMES[id],districtId:district,w:34,h:26,interior:true,floor:'wood',start:id==='harvestbarn'?{x:18,y:9,dir:'left'}:id==='harvestkitchen'?{x:18,y:12,dir:'left'}:{x:18,y:7,dir:'left'},ground:Array(26).fill('.'.repeat(34)),objects,people});
const counter=(id,asset,x,y,extra={})=>art('harvest-'+id,'farm-harvest-'+asset,x,y,5,3,extra);
export const HARVEST_SPACES={
 harvestgreen:{name:HARVEST_NAMES.harvestgreen,districtId:district,w:84,h:52,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:26,w:9,h:11},{x:75,y:26,w:9,h:11},{x:75,y:40,w:9,h:9}],start:{x:39,y:29,dir:'up'},ground:paths(84,52,[[0,28,84,8],[12,14,58,6],[28,17,19,26],[11,39,73,7],[59,17,10,27]]),objects:[
  art('harvest-barn-front','farm-harvest-barn-front',12,7,8,7,{look:'A broad timber store with its receiving room behind the doorway.',doors:[{x:16,y:13,to:'harvestbarn',ax:16,ay:18,dir:'up'}]}),
  front('harvest-kitchen-front',58,7,'harvestkitchen'),front('harvest-library-front',58,33,'seedlibrary'),
  counter('plan-table','plan-open',34,23,{activity:'harvest-plan',inspection:'plan-table'}),...study('harvestgreen',34,32),
  ...[[32,20],[40,20],[24,40],[51,41]].map(([x,y],i)=>art('harvest-green-shade:'+i,'acacia',x,y,2,1)),
  exit('harvest-workshop-return',4,31,'workshopcourt',39,41,'left'),exit('harvest-field-path',80,31,'harvestfieldroute',7,31,'right'),exit('harvest-camp-path',80,43,'camproad',7,30,'right'),
 ],people:[worker('coordinator')]},
 harvestfieldroute:{name:HARVEST_NAMES.harvestfieldroute,districtId:district,w:84,h:52,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:26,w:9,h:11}],start:{x:20,y:24,dir:'up'},ground:paths(84,52,[[0,28,77,8],[13,23,19,13],[30,12,8,29],[13,39,57,6]]),objects:[
  art('harvest-ready-stock','farm-harvest-ready-stock-3',15,19,7,4,{activity:'harvest-source',inspection:'ready-stock',look:'Three already-ready portions occupy one crop bed, apart from the dry carrier path.'}),
  counter('field-counter','field-counter-0',16,27,{activity:'harvest-collect',look:'Gathered portions have their own supported pickup counter.'}),
  ...[[43,14],[56,14],[43,23],[56,23]].map(([x,y],i)=>art('harvest-planted-row:'+i,'farm-harvest-planted-row',x,y,7,4,{look:'Separate planted rows remain planted; reading or leaving does not spoil them.'})),
  ...study('harvestfieldroute',25,38),...[[10,16],[72,20],[68,39]].map(([x,y],i)=>art('harvest-field-shade:'+i,'acacia',x,y,2,1)),
  exit('harvest-green-return',4,31,'harvestgreen',77,31,'left'),
 ],people:[worker('grower'),worker('carrier')]},
 harvestbarn:room('harvestbarn',[
  art('harvest-barn-window','window',15,1,2,2),
  counter('barn-counter','barn-counter-0',13,10,{activity:'harvest-barn',inspection:'barn-counter',look:'All three delivered portions arrive on this receiving counter before allocation.'}),
  counter('reserve-shelf','reserve-0',13,5,{activity:'harvest-reserve',inspection:'reserve-shelf',look:'One reserved portion stays on this raised shelf after allocation.'}),
  counter('meal-counter','meal-counter-0',22,10,{activity:'harvest-meal-pickup',look:'The two kitchen portions have a separate supported pickup place.'}),
  ...study('harvestbarn',23,16),door('harvest-barn-return',16,19,'harvestgreen',16,15),
 ],[]),
 harvestkitchen:room('harvestkitchen',[
  art('harvest-kitchen-window','window',15,1,2,2),art('harvest-kitchen-shelf','bookshelf',25,2,2,2),
  counter('kitchen-preparation','preparation-empty',13,9,{activity:'harvest-preparation',inspection:'kitchen-preparation',look:'Preparation stays on its own counter; serving is a later, separate action.'}),
  counter('serving-table','serving-0',13,15,{activity:'harvest-serving',inspection:'serving-table',look:'The shared meal has a supported serving place, separate from the barn reserve.'}),
  ...study('harvestkitchen',23,16),door('harvest-kitchen-return',16,19,'harvestgreen',60,15),
 ],[worker('cook')]),
 seedlibrary:room('seedlibrary',[
  art('harvest-library-window','window',15,1,2,2),art('harvest-library-shelf','bookshelf',5,2,2,2),art('harvest-library-shelf-2','bookshelf',25,2,2,2),
  table('harvest-family-table',15,7),item('harvest-family-cards','farm-harvest-family-noun',15,7,'harvest-family-table','harvest-reading'),
  table('harvest-season-table',15,3),item('harvest-season-cards','farm-harvest-rabiSeason',15,3,'harvest-season-table','harvest-seasons'),
  table('harvest-personal-table',15,13),item('harvest-personal-card','farm-harvest-card-gather',15,13,'harvest-personal-table','harvest-personal'),
  table('harvest-scholar-desk',23,13),item('harvest-scholar-folio','farm-harvest-folio-empty',23,13,'harvest-scholar-desk','farmland-scholar'),
  ...study('seedlibrary',24,4),door('harvest-library-return',16,19,'harvestgreen',60,41),
 ],[{id:'rafaseedlibrarian',x:17,y:7,dir:'left',activity:'harvest-reading'},{id:'akramfarmscholar',x:25,y:13,dir:'left',activity:'farmland-scholar'}]),
 camproad:{name:HARVEST_NAMES.camproad,districtId:district,w:84,h:52,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:25,w:9,h:11},{x:75,y:26,w:9,h:11}],start:{x:39,y:29,dir:'right'},ground:paths(84,52,[[0,28,84,8],[25,17,24,25],[26,40,37,5]]),objects:[
  art('harvest-road-sign','farm-harvest-route-sign',36,25,2,3,{activity:'harvest-study',study:'camproad'}),
  table('harvest-discovery-table',43,27),item('harvest-discovery','farm-harvest-discovery-note',43,27,'harvest-discovery-table','harvest-discover'),
  ...study('camproad',35,36),...[[25,23],[50,23],[60,39],[21,40]].map(([x,y],i)=>art('harvest-road-shade:'+i,'acacia',x,y,2,1)),
  exit('harvest-road-return',4,30,'harvestgreen',77,43,'left'),
  exit('camp-welcome-road',80,31,'welcomecircle',7,31,'right',{requires:['farmlandMasterPassed'],requiresMasterPage:'farmland',gateMessage:'Meet Akram in the seed library and complete the Farmland scholar trial before taking the Camp road.',pageGateMessage:'Collect the Farmland page from Akram’s folio before taking the Camp road.'}),
 ],people:[{id:'tammamroutekeeper',x:40,y:27,dir:'left',activity:'harvest-return',returnId:'coordinator'}]},
};
