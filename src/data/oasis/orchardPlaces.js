// Shared native Orchard construction; controls, audio and human review remain pending.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths as paths} from './nativePlaceTools.js';
import {ORCHARD_LOTS} from './orchard.js';
const district='farmland:orchard';
export const ORCHARD_NAMES={orchardgate:'Orchard gate',fruitpath:'The fruit path',sortingyard:'Sorting yard',fruitstore:'Fruit store',preservingkitchen:'Preserving kitchen',orchardhome:'Orchard home'};
export const ORCHARD_IDS=Object.fromEntries(['orchard-gate','fruit-path','sorting-yard','fruit-store','preserving-kitchen','orchard-home'].map((id,i)=>[Object.keys(ORCHARD_NAMES)[i],`${district}:${id}`]));
export const ORCHARD_CAST=[['salihsorter','Salih','orchard_salih'],['dalialabelkeeper','Dalia','orchard_dalia'],['fouadstorekeeper','Fouad','orchard_fouad'],['asmafruitcook','Asma','orchard_asma'],['husamorchardwalker','Husam','orchard_husam'],['najathouseholder','Najat','orchard_najat']];
export const ORCHARD_ART=Object.fromEntries([
 ...['tuffah','inab','rumman','nadij','tari','hulw','hamidTaste','sulb','akhtar','afriz','card-apples','card-grapes','discovery-note','compare-size','compare-taste'].map(id=>[id,32,24]),
 ...ORCHARD_LOTS.flatMap(l=>Array.from({length:l.stock+1},(_,i)=>['stock-'+l.id+'-'+i,80,48])),
 ...['plan-open','plan-store','plan-done','packing-empty','packing-apples','packing-grapes','receiving-empty','receiving-apples','receiving-grapes'].map(id=>[id,80,48]),
 ['apple-tree',48,64],['pomegranate-tree',48,64],['grape-vine',64,32],['gate-post',32,48],['carried-apples',14,12],['carried-grapes',14,12],
].map(([id,w,h])=>['orchard-'+id,{w,h,original:'scripts/build-orchard-assets.py'}]));
const study=(map,x,y)=>[table(`orchard-study-table:${map}`,x,y),item(`orchard-study:${map}`,'journal',x,y,`orchard-study-table:${map}`,'orchard-study',{study:map})];
const home=(id,objects,people)=>({name:ORCHARD_NAMES[id],districtId:district,w:30,h:24,interior:true,floor:'wood',start:{x:14,y:12,dir:'up'},ground:Array(24).fill('.'.repeat(30)),objects,people});
const front=(id,x,y,to)=>art(id,'scholars-house-2story-a',x,y,5,7,{look:ORCHARD_NAMES[to]+'. The receiving bench is reached through its clear doorway.',doors:[{x:x+2,y:y+6,to,ax:14,ay:13,dir:'up'}]});
const orchardTrees=(id,points)=>points.map(([x,y,fruit],i)=>art(`${id}:${i}`,'orchard-'+fruit+'-tree',x,y,2,1,{look:'An established fruit tree beside the picking route. This finite sorting task does not change its age.'}));
const tufts=(id,points)=>points.map(([x,y],i)=>art(`${id}:${i}`,'tuft',x,y,1,1,{solid:false}));
export const ORCHARD_SPACES={
 orchardgate:{name:ORCHARD_NAMES.orchardgate,districtId:district,w:68,h:46,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:24,w:9,h:9},{x:59,y:24,w:9,h:9}],start:{x:30,y:28,dir:'up'},ground:paths(68,46,[[0,26,68,6],[23,13,24,24]]),objects:[
  art('orchard-gate-post:left','orchard-gate-post',25,26,2,3,{look:'A fruit sign hangs on the entrance post.'}),art('orchard-gate-post:right','orchard-gate-post',38,26,2,3,{look:'The two posts frame the clear road into the orchard.'}),
  ...orchardTrees('orchard-gate-tree',[[21,24,'apple'],[41,24,'pomegranate'],[21,34,'pomegranate'],[41,34,'apple']]),
  ...study('orchardgate',30,23),...tufts('orchard-gate-green',[[10,19],[21,9],[43,9],[53,19],[21,39],[43,39]]),
  exit('orchard-canal-return',4,29,'channelroute',61,27,'left'),exit('orchard-fruit-path',63,29,'fruitpath',7,29,'right'),
 ],people:[{id:'dalialabelkeeper',x:35,y:28,dir:'left',activity:'orchard-gate'}]},
 fruitpath:{name:ORCHARD_NAMES.fruitpath,districtId:district,w:76,h:48,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:24,w:9,h:10},{x:67,y:24,w:9,h:10}],start:{x:35,y:28,dir:'up'},ground:paths(76,48,[[0,26,76,7],[30,9,9,31],[11,13,50,6],[11,37,50,4]]),objects:[
  ...orchardTrees('orchard-path-tree',[[13,9,'apple'],[22,9,'pomegranate'],[44,9,'apple'],[55,9,'pomegranate'],[13,20,'pomegranate'],[22,20,'apple'],[44,20,'pomegranate'],[55,20,'apple'],[13,35,'apple'],[55,35,'pomegranate'],[27,24,'apple'],[42,24,'pomegranate']]),
  ...[[16,17],[48,17],[26,35],[42,35]].map(([x,y],i)=>art('orchard-path-vine:'+i,'orchard-grape-vine',x,y,4,1,{look:'Grape vines hang from visible wooden supports beside the dry footpath.'})),
  table('orchard-path-note-table',30,22),item('orchard-path-note','orchard-discovery-note',30,22,'orchard-path-note-table','orchard-discover'),...study('fruitpath',40,31),
  ...tufts('orchard-path-green',[[7,14],[65,14],[7,38],[65,38],[30,5],[40,5]]),exit('orchard-gate-return',4,29,'orchardgate',60,29,'left'),exit('orchard-yard-path',71,29,'sortingyard',7,29,'right'),
 ],people:[{id:'husamorchardwalker',x:36,y:28,dir:'left',activity:'orchard-return',returnId:'path'}]},
 sortingyard:{name:ORCHARD_NAMES.sortingyard,districtId:district,w:72,h:48,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:26,w:9,h:9}],start:{x:34,y:20,dir:'up'},ground:paths(72,48,[[0,28,55,6],[22,12,30,27],[12,12,42,7]]),objects:[
  front('orchard-store-front',12,5,'fruitstore'),front('orchard-kitchen-front',50,5,'preservingkitchen'),front('orchard-home-front',50,31,'orchardhome'),
  ...ORCHARD_LOTS.map((l,i)=>art('orchard-lot:'+l.id,'orchard-stock-'+l.id+'-'+l.stock,28+(i%2)*7,15+Math.floor(i/2)*8,5,3,{activity:'orchard-lot',lot:l.id,inspection:l.id,look:'A supported bench holds a finite labelled batch of filled baskets.'})),
  art('orchard-plan-board','orchard-plan-open',44,18,5,3,{activity:'orchard-plan'}),art('orchard-packing-bench','orchard-packing-empty',27,32,5,3,{activity:'orchard-load'}),...study('sortingyard',41,28),
  ...orchardTrees('orchard-yard-shade',[[7,12,'apple'],[59,14,'pomegranate'],[12,36,'pomegranate'],[58,38,'apple']]),
  ...tufts('orchard-yard-green',[[21,8],[42,8],[19,39],[38,39]]),exit('orchard-path-return',4,30,'fruitpath',68,29,'left'),
 ],people:[{id:'salihsorter',x:36,y:20,dir:'left',activity:'orchard-plan'}]},
 fruitstore:home('fruitstore',[
  art('orchard-store-window','window',13,1,2,2),art('orchard-store-rack','bookshelf',3,1,2,2,{look:'Empty crates have their own raised shelf.'}),
  art('orchard-store-receiving','orchard-receiving-empty',5,9,5,3,{activity:'orchard-deliver',destination:'fruitstore',order:'store',inspection:'store-bench'}),
  ...study('fruitstore',19,14),door('orchard-store-return',14,17,'sortingyard',14,13),
 ],[{id:'fouadstorekeeper',x:13,y:10,dir:'left',activity:'orchard-deliver',destination:'fruitstore',order:'store',inspection:'store-bench'}]),
 preservingkitchen:home('preservingkitchen',[
  art('orchard-kitchen-window','window',13,1,2,2),art('orchard-kitchen-shelf','bookshelf',22,1,2,2,{look:'Covered pots stay on a supported shelf.'}),
  art('orchard-kitchen-receiving','orchard-receiving-empty',5,9,5,3,{activity:'orchard-deliver',destination:'preservingkitchen',order:'kitchen',inspection:'kitchen-bench'}),
  art('orchard-kitchen-meal','farm-village-meal-ready',19,9,5,3,{look:'A shared table waits beside the separate fruit receiving bench. No preserving recipe is taught.'}),
  ...study('preservingkitchen',19,15),door('orchard-kitchen-return',14,17,'sortingyard',52,13),
 ],[{id:'asmafruitcook',x:13,y:10,dir:'left',activity:'orchard-deliver',destination:'preservingkitchen',order:'kitchen',inspection:'kitchen-bench'}]),
 orchardhome:home('orchardhome',[
  art('orchard-home-bed','bed',5,2,2,3),art('orchard-home-window','window',13,1,2,2),art('orchard-home-wardrobe','wardrobe',22,2,2,2),
  table('orchard-reading-table',8,10),item('orchard-comparison-cards','orchard-compare-size',8,10,'orchard-reading-table','orchard-reading'),
  table('orchard-personal-table',19,10),item('orchard-personal-card','orchard-card-apples',19,10,'orchard-personal-table','orchard-personal'),
  ...study('orchardhome',19,15),door('orchard-home-return',14,17,'sortingyard',52,39),
 ],[{id:'najathouseholder',x:14,y:10,dir:'left',activity:'orchard-reading'}]),
};
