import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths as paths} from './nativePlaceTools.js';
const district='farmland:village';
export const FARM_VILLAGE_NAMES={farmsquare:'Farm Square',fieldlane:'Field Lane',farmhouse:'Farmhouse',farmkitchen:'Farm Village kitchen',toolshed:'Tool shed',farmneighbour:'Neighbour’s home'};
export const FARM_VILLAGE_IDS=Object.fromEntries(['farm-square','field-lane','farmhouse','shared-kitchen','tool-shed','neighbour-home'].map((id,i)=>[Object.keys(FARM_VILLAGE_NAMES)[i],`${district}:${id}`]));
export const FARM_VILLAGE_ART=Object.fromEntries([
 ...['amalWork','aamal','abda','aghsil','azra','ajma','ahmil','artah','adaa','haql','badhra','turab','tartib','khutwa','note','card-green','card-blue'].map(id=>[id,32,24]),
 ...['routine-open','routine-grower','routine-done','wash-dirty','wash-clean','wash-clean-0','wash-clean-1','wash-clean-2','empty-baskets-2','tools-rack','seed-store-2','seed-store-1','seed-store-0','produce-0','produce-1','produce-2','meal-empty','meal-ready'].map(id=>[id,80,48]),
 ...['bed-empty','bed-sown','bed-mature','bed-picked'].map(id=>[id,64,48]),['carried-produce',14,12],
].map(([id,w,h])=>['farm-village-'+id,{w,h,original:'scripts/build-farm-village-assets.py'}]));
const study=(map,x,y)=>[table(`farm-village-study-table:${map}`,x,y),item(`farm-village-study:${map}`,'journal',x,y,`farm-village-study-table:${map}`,'farm-village-study',{study:map})];
const home=(id,objects,people)=>({name:FARM_VILLAGE_NAMES[id],districtId:district,w:30,h:24,interior:true,floor:'wood',start:{x:14,y:12,dir:'up'},ground:Array(24).fill('.'.repeat(30)),objects,people});
const front=(id,x,y,to)=>art(id,'scholars-house-2story-a',x,y,5,7,{look:FARM_VILLAGE_NAMES[to]+'. A clear doorway opens from the working court.',doors:[{x:x+2,y:y+6,to,ax:14,ay:13,dir:'up'}]});
const palms=(id,points)=>points.map(([x,y],i)=>({id:`${id}:${i}`,kind:'palm',x,y,w:2,look:'Shade beside the working path.'}));
const tufts=(id,points)=>points.map(([x,y],i)=>art(`${id}:${i}`,'tuft',x,y,1,1,{solid:false}));
export const FARM_VILLAGE_SPACES={
 farmsquare:{name:FARM_VILLAGE_NAMES.farmsquare,districtId:district,w:72,h:48,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:26,w:9,h:9},{x:63,y:26,w:9,h:9}],start:{x:32,y:25,dir:'up'},ground:paths(72,48,[[0,28,72,6],[14,14,43,25]]),objects:[
  front('farm-village-farmhouse-front',12,7,'farmhouse'),front('farm-village-kitchen-front',50,7,'farmkitchen'),front('farm-village-shed-front',12,32,'toolshed'),front('farm-village-neighbour-front',50,32,'farmneighbour'),
  art('farm-village-routine-plan','farm-village-routine-open',29,22,5,3,{activity:'farm-village-plan'}),...study('farmsquare',40,24),
  ...palms('farm-village-court-shade',[[25,14],[39,14],[7,19],[61,19],[7,40],[61,40]]),...tufts('farm-village-court-green',[[22,17],[45,17],[22,37],[45,37],[26,40],[39,40]]),
  exit('farm-village-market-return',4,30,'farmlandroad',60,29,'left'),exit('farm-village-fields-path',67,30,'fieldlane',7,29,'right'),
 ],people:[{id:'naimfarmer',x:35,y:24,dir:'left',activity:'farm-village-plan'}]},
 fieldlane:{name:FARM_VILLAGE_NAMES.fieldlane,districtId:district,w:68,h:46,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:25,w:9,h:9}],start:{x:32,y:20,dir:'up'},ground:paths(68,46,[[0,27,42,6],[29,8,8,30],[14,18,42,4]]),objects:[
  art('farm-village-seed-bed:north','farm-village-bed-empty',26,12,4,3,{activity:'farm-village-bed',plot:'north',bed:'seed',look:'Prepared soil for one seed portion. It is separate from the mature crop.'}),
  art('farm-village-seed-bed:south','farm-village-bed-empty',26,23,4,3,{activity:'farm-village-bed',plot:'south',bed:'seed',look:'A second prepared bed. Sowing changes this soil, not the older crop.'}),
  art('farm-village-mature-bed:north','farm-village-bed-mature',34,12,4,3,{activity:'farm-village-bed',plot:'north',bed:'mature',look:'An already mature carrot bed, grown before this story begins.'}),
  art('farm-village-mature-bed:south','farm-village-bed-mature',34,23,4,3,{activity:'farm-village-bed',plot:'south',bed:'mature',look:'A second already mature carrot bed, with one finite basket portion.'}),
  ...[[8,12],[8,23],[51,12],[51,23],[18,4],[42,4]].map(([x,y],i)=>art('farm-village-neighbour-row:'+i,'farm-village-bed-mature',x,y,4,3,{look:'A neighbouring crop row outside this two-basket task.'})),
  art('farm-village-field-output','farm-village-produce-0',42,33,5,3,{activity:'farm-village-load'}),...study('fieldlane',21,34),
  ...palms('farm-village-field-shade',[[9,8],[31,3],[58,10],[11,38],[57,38]]),...tufts('farm-village-field-green',[[14,8],[22,8],[42,8],[50,8],[15,40],[22,40],[42,40],[50,40]]),
  exit('farm-village-square-return',4,29,'farmsquare',65,30,'left'),
 ],people:[{id:'hajarfieldkeeper',x:37,y:20,dir:'right',activity:'farm-village-fields'}]},
 farmhouse:home('farmhouse',[
  art('farm-village-home-bed','bed',5,2,2,3),art('farm-village-home-wardrobe','wardrobe',22,2,2,2),art('farm-village-home-window','window',13,1,2,2),
  table('farm-village-personal-table',9,10),item('farm-village-personal-card','farm-village-card-green',9,10,'farm-village-personal-table','farm-village-personal'),
  ...study('farmhouse',20,14),door('farm-village-farmhouse-return',14,17,'farmsquare',14,15),
 ],[{id:'rahmahouseholder',x:13,y:11,dir:'left',activity:'farm-village-personal'}]),
 farmkitchen:home('farmkitchen',[
  art('farm-village-kitchen-preparation','farm-village-produce-0',4,9,5,3,{activity:'farm-village-serve'}),art('farm-village-kitchen-table','farm-village-meal-empty',19,9,5,3,{activity:'farm-village-return',returnId:'kitchen'}),
  art('farm-village-kitchen-shelf','bookshelf',3,1,2,2,{look:'Covered bowls and dry supplies have a shelf.'}),...study('farmkitchen',19,15),door('farm-village-kitchen-return',14,17,'farmsquare',52,15),
 ],[{id:'samahcook',x:14,y:10,dir:'left',activity:'farm-village-cook'}]),
 toolshed:home('toolshed',[
  art('farm-village-basket-basin','farm-village-wash-dirty',4,9,5,3,{activity:'farm-village-wash'}),art('farm-village-tool-rack','farm-village-tools-rack',19,5,5,3,{look:'Hand tools hang above their supported bench.'}),
  art('farm-village-seed-supply','farm-village-seed-store-2',19,10,5,3,{activity:'farm-village-seeds'}),...study('toolshed',3,16),door('farm-village-shed-return',14,17,'farmsquare',14,40),
 ],[{id:'zubayrtoolkeeper',x:13,y:10,dir:'left',activity:'farm-village-shed'}]),
 farmneighbour:home('farmneighbour',[
  art('farm-village-neighbour-bed','bed',21,2,2,3),art('farm-village-neighbour-window','window',8,1,2,2),
  table('farm-village-discovery-table',8,9),item('farm-village-routine-note','farm-village-note',8,9,'farm-village-discovery-table','farm-village-discover'),
  table('farm-village-reading-table',18,11),item('farm-village-verb-cards','farm-village-tartib',18,11,'farm-village-reading-table','farm-village-reading'),
  ...study('farmneighbour',3,16),door('farm-village-neighbour-return',14,17,'farmsquare',52,40),
 ],[{id:'ashrafneighbour',x:13,y:10,dir:'left',activity:'farm-village-neighbour'}]),
};
