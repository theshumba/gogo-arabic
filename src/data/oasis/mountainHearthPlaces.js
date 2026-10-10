// Shared native placements for the registered Hearth district. Owner review remains pending.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
const district='mountain_village:hearth_lane';
export const MOUNTAIN_HEARTH_NAMES={hearthlane:'Hearth Lane',hearthkitchen:'The shared kitchen',hearthpantry:'The measured pantry',hearthcourtyard:'The household courtyard',hearthbakery:'The baker’s workroom',hearthterrace:'The terrace stair'};
export const MOUNTAIN_HEARTH_IDS=Object.fromEntries(Object.keys(MOUNTAIN_HEARTH_NAMES).map((id,i)=>[id,district+':'+['lane','kitchen','pantry','family-courtyard','bakery','terrace-stair'][i]]));
export const MOUNTAIN_HEARTH_CAST=[['hearthnaylaorganiser','Nayla','hearth_nayla'],['hearthharuncook','Harun','hearth_harun'],['hearthfawzikeeper','Fawzi','hearth_fawzi'],['hearthsalwahousehold','Salwa','hearth_salwa'],['hearthrashidbaker','Rashid','hearth_rashid'],['hearthlubnaneighbour','Lubna','hearth_lubna']];
export const MOUNTAIN_HEARTH_MEAL_TABLE={surface:{x:4,y:7,w:88,h:28},portionSlots:[{x:16,y:19},{x:36,y:19},{x:56,y:19},{x:76,y:19}]};
export const MOUNTAIN_HEARTH_WORD_IDS=['wajba', 'fatur', 'ashaa', 'ghadaa', 'qidr', 'milaqa', 'mighrafa', 'tabaq', 'tahin', 'ajin', 'hatab', 'mawqid', 'mandil', 'maida', 'farah', 'huzn', 'amal', 'sabr', 'niyya', 'takhtit', 'hissa', 'diyafa', 'nuas', 'yaqaza'];
export const MOUNTAIN_HEARTH_ART=Object.fromEntries([
 ['kitchen-front',144,112],['pantry-front',96,96],['bakery-front',128,112],['hearth',64,64],['pantry-shelf',64,64],['kneading-bench',64,48],['bread-rack',48,64],['firewood-rack',48,32],['terrace-rail',64,32],['meal-table',96,64],['meal-awning',96,48],
 ['meal-plan',32,24],['changed-plan',32,24],['portion-ledger',32,24],['bakery-note',32,24],['terrace-account',32,24],['tablecloth',32,24],['portion-tray',32,24],['pot',32,24],['flour-bowl',32,24],['dough',32,24],['bread',32,24],['plate',16,16],['spoon',16,16],['held-tray',16,12],
 ['pantry-shelf-empty',64,64],['bread-rack-empty',48,64],['kneading-empty',64,48],['kneading-flour',64,48],['kneading-dough',64,48],['tray-empty',32,24],['held-tray-empty',16,12],['held-ingredients',16,12],['held-pot',16,12],['held-flour',16,12],['held-dough',16,12],['held-bread',16,12],['serving',16,12],['pot-cooked',32,24],['held-tray-1',16,12],['held-tray-2',16,12],['held-tray-3',16,12],['firewood-rack-empty',48,32],['flour-bowl-half',32,24],['hearth-idle',64,64],
 ...MOUNTAIN_HEARTH_WORD_IDS.map(id=>['word-'+id,32,24]),
].map(([id,w,h])=>['hearth-'+id,{w,h,original:'scripts/build-mountain-hearth-assets.py'}]));
Object.assign(MOUNTAIN_HEARTH_ART['hearth-meal-table'],MOUNTAIN_HEARTH_MEAL_TABLE);
const person=(id,x,y,activity,dir='down')=>({id,x,y,dir,activity});
const paths=(w,h,r)=>nativePaths(w,h,r).map(row=>row.replaceAll('p','='));
const cards=(id,x,y,asset,activity,extra={})=>[table(id+'-table',x,y),item(id+'-card',asset,x,y,id+'-table',activity,extra)];
const study=(id,x,y)=>cards('hearth-study:'+id,x,y,'hearth-meal-plan','hearth-study',{study:id});
const cliff=(id,x,y,count)=>Array.from({length:count},(_,i)=>art(id+':'+i,'ridge-arrival-cliff',x+i*3,y,3,1));
const front=(id,asset,x,y,to,width,ax,ay)=>art(id,asset,x,y,width,3,{doors:[{x:x+Math.floor(width/2),y:y+2,to,ax,ay,dir:'up'}]});
const room=(id,w,h,objects,people,start={x:Math.floor(w/2),y:h-5,dir:'up'})=>({name:MOUNTAIN_HEARTH_NAMES[id],districtId:district,w,h,interior:true,floor:'mountain-boards',nativeGroundLayers:true,start,ground:Array.from({length:h},(_,y)=>y<2||y===h-1?'#'.repeat(w):'#'+'.'.repeat(w-2)+'#'),objects,people});
export const MOUNTAIN_HEARTH_SPACES={
 hearthlane:{name:MOUNTAIN_HEARTH_NAMES.hearthlane,districtId:district,w:88,h:60,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:26,w:9,h:12},{x:79,y:26,w:9,h:12},{x:37,y:51,w:12,h:9}],start:{x:42,y:36,dir:'up'},ground:paths(88,60,[[0,29,88,7],[38,18,9,42],[19,27,46,15],[18,34,10,13],[57,25,8,18]]),objects:[
  front('hearth-kitchen-front','hearth-kitchen-front',33,19,'hearthkitchen',9,18,23),front('hearth-pantry-front','hearth-pantry-front',59,27,'hearthpantry',6,14,19),front('hearth-bakery-front','hearth-bakery-front',17,39,'hearthbakery',8,16,23),
  ...cliff('hearth-lane-upper-west',15,25,6),...cliff('hearth-lane-upper-east',46,25,4),...cliff('hearth-lane-lower-east',48,44,8),
  art('hearth-lane-shade','hearth-meal-awning',39,30,6,1,{solid:false}),art('hearth-lane-shade-west','ridge-arrival-shade-post',39,31,1,1),art('hearth-lane-shade-east','ridge-arrival-shade-post',44,31,1,1),
  ...cards('hearth-lane-plan',40,33,'hearth-meal-plan','hearth-agreed-plan'),art('hearth-lane-rest-bench','ridge-arrival-bench',48,37,3,1,{activity:'hearth-rest'}),...study('hearthlane',31,39),
  art('hearth-lane-west-pine','ridge-arrival-pine',14,29,2,1),art('hearth-lane-east-pine','ridge-arrival-pine',70,34,2,1),
  exit('hearth-lane-court-return',43,56,'healercourt',76,34,'left'),exit('hearth-lane-family-path',4,32,'hearthcourtyard',65,28,'left'),exit('hearth-lane-terrace-path',83,32,'hearthterrace',6,28,'right'),
 ],people:[person('hearthnaylaorganiser',43,35,'hearth-organiser','left')]},
 hearthkitchen:room('hearthkitchen',36,28,[
  art('hearth-kitchen-cooking-place','hearth-hearth-idle',6,8,4,2,{activity:'hearth-cooking-place',potSupport:{x:16,y:-19,w:32,h:24}}),art('hearth-kitchen-firewood','hearth-firewood-rack',5,13,3,1),
  ...cards('hearth-kitchen-pot',11,9,'hearth-pot','hearth-pot-support'),...cards('hearth-kitchen-plan',24,8,'hearth-changed-plan','hearth-meal-reading'),
  art('hearth-kitchen-meal-table','hearth-meal-table',14,14,6,2,{activity:'hearth-serving-place',...MOUNTAIN_HEARTH_MEAL_TABLE,look:'Four empty settings share one supported table. Serving has not happened yet.'}),
  ...cards('hearth-kitchen-tray',25,14,'hearth-tray-empty','hearth-serving-tray'),...study('hearthkitchen',7,20),art('hearth-kitchen-rest-bench','ridge-arrival-bench',24,20,3,1,{activity:'hearth-rest'}),door('hearth-kitchen-return',18,25,'hearthlane',37,23),
 ],[person('hearthharuncook',17,18,'hearth-cook','left')]),
 hearthpantry:room('hearthpantry',28,24,[
  art('hearth-pantry-reserve-left','hearth-pantry-shelf',5,8,4,1),art('hearth-pantry-reserve-right','hearth-pantry-shelf',19,8,4,1),
  ...cards('hearth-pantry-count',12,11,'hearth-portion-ledger','hearth-portion-reading'),...cards('hearth-pantry-batch',5,13,'hearth-portion-ledger','hearth-measured-batch'),...study('hearthpantry',18,15),
  door('hearth-pantry-return',14,21,'hearthlane',62,31),
 ],[person('hearthfawzikeeper',13,13,'hearth-pantry-keeper','up')]),
 hearthcourtyard:{name:MOUNTAIN_HEARTH_NAMES.hearthcourtyard,districtId:district,w:72,h:52,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:63,y:23,w:9,h:12},{x:29,y:43,w:12,h:9}],start:{x:34,y:29,dir:'up'},ground:paths(72,52,[[13,26,59,7],[31,16,7,36],[16,18,37,5],[15,19,7,21],[49,19,7,21]]),objects:[
  ...cliff('hearth-family-north',20,17,10),...cliff('hearth-family-south-west',15,38,5),...cliff('hearth-family-south-east',42,38,5),
  art('hearth-family-shade','hearth-meal-awning',29,22,6,1,{solid:false}),art('hearth-family-shade-west','ridge-arrival-shade-post',29,23,1,1),art('hearth-family-shade-east','ridge-arrival-shade-post',34,23,1,1),
  art('hearth-family-rest-bench','ridge-arrival-bench',30,25,3,1,{activity:'hearth-rest'}),...cards('hearth-family-wishes',38,27,'hearth-meal-plan','hearth-household-wishes'),...study('hearthcourtyard',19,31),
  art('hearth-family-pine-west','ridge-arrival-pine',15,24,2,1),art('hearth-family-pine-east','ridge-arrival-pine',52,33,2,1),
  exit('hearth-family-lane-return',67,28,'hearthlane',7,32,'right'),exit('hearth-family-terrace-path',34,48,'hearthterrace',38,7,'down'),
 ],people:[person('hearthsalwahousehold',34,27,'hearth-first-household','left')]},
 hearthbakery:room('hearthbakery',32,28,[
  art('hearth-bakery-oven','hearth-hearth-idle',6,8,4,2,{activity:'hearth-baking-place'}),art('hearth-bakery-firewood','hearth-firewood-rack',5,13,3,1),art('hearth-bakery-kneading','hearth-kneading-empty',15,12,4,2,{activity:'hearth-kneading-place'}),art('hearth-bakery-output','hearth-bread-rack-empty',24,10,3,1,{activity:'hearth-bread-output'}),
  ...cards('hearth-bakery-flour',11,9,'hearth-flour-bowl','hearth-flour-stock'),...cards('hearth-bakery-promise',21,16,'hearth-bakery-note','hearth-bakery-reading'),...study('hearthbakery',7,20),
  art('hearth-bakery-rest-bench','ridge-arrival-bench',24,21,3,1,{activity:'hearth-rest'}),door('hearth-bakery-return',16,25,'hearthlane',21,43),
 ],[person('hearthrashidbaker',17,15,'hearth-second-household','up')]),
 hearthterrace:{name:MOUNTAIN_HEARTH_NAMES.hearthterrace,districtId:district,w:80,h:52,interior:false,floor:'mountain-stone',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:23,w:9,h:12},{x:34,y:0,w:12,h:9}],start:{x:38,y:29,dir:'up'},ground:paths(80,52,[[0,26,64,7],[35,0,8,35],[24,15,37,5],[22,17,8,18],[57,17,7,20]]),objects:[
  ...cliff('hearth-terrace-west-edge',14,23,6),...cliff('hearth-terrace-east-edge',48,23,6),...cliff('hearth-terrace-low-edge',24,37,11),
  art('hearth-terrace-stairs','ridge-arrival-stair',37,17,3,3,{solid:false,ground:true}),art('hearth-terrace-rail-west','hearth-terrace-rail',29,20,4,1),art('hearth-terrace-rail-east','hearth-terrace-rail',44,20,4,1),
  ...cards('hearth-terrace-remembered',42,27,'hearth-terrace-account','hearth-terrace-reading'),...study('hearthterrace',29,31),art('hearth-terrace-rest-bench','ridge-arrival-bench',52,30,3,1,{activity:'hearth-rest'}),
  art('hearth-terrace-pine','ridge-arrival-pine',61,24,2,1),exit('hearth-terrace-lane-return',4,28,'hearthlane',80,32,'left'),exit('hearth-terrace-family-return',38,4,'hearthcourtyard',34,45,'up'),
 ],people:[person('hearthlubnaneighbour',40,28,'hearth-neighbour','right')]},
};
