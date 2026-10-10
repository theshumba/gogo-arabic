import {COASTAL_BOATYARD_SPACES} from './coastalBoatyardPlaces.js';
import {coastalBoatyardStock,validateCoastalBoatyardWork,coastalBoatyardPatchUnits} from './coastalBoatyardWork.js';
import {surfaceItem as item} from './nativePlaceTools.js';
export function projectCoastalBoatyardSpace(id,work){
 const source=COASTAL_BOATYARD_SPACES[id];if(!source)return null;
 const w=validateCoastalBoatyardWork(work),n=w.tasks.length,stock=coastalBoatyardStock(w);
 const map={...source,ground:[...source.ground],people:source.people.map(p=>({...p})),objects:source.objects.map(o=>({...o}))};
 const on=(objectId,asset,supportId,activity,extra={})=>{const support=map.objects.find(o=>o.id===supportId);if(!support)throw Error('Missing Boatyard source support: '+supportId);return item(objectId,asset,support.x,support.y,supportId,activity,extra);};
 if(id==='coastalBoatyardSlip'){
  const boat=map.objects.find(o=>o.id==='coastalBoatyard-boat');boat.asset='coastalBoatyard-boat-'+(n===7?'ready':n>=4?'sealed':n===3?'pegged':n===2?'fitted':'damaged');boat.completedHull=n>=4;boat.completedSail=n===7;
 }
 if(id==='coastalBoatyardTimber'&&stock.plank.rack)map.objects.push(on('coastalBoatyard-hull-kit','coastalBoatyard-hull-kit','coastalBoatyard-kit-rack','coastal-boatyard-kit'));
 if(id==='coastalBoatyardLoft'){
  if(stock.cloth.rack)map.objects.push(on('coastalBoatyard-cloth-stock','coastalBoatyard-cloth-stock','coastalBoatyard-cutting-bench','coastal-boatyard-cloth',{units:3}));
  if(stock.cloth.remnant)map.objects.push(on('coastalBoatyard-cloth-remnant','coastalBoatyard-cloth-remnant','coastalBoatyard-cutting-bench','coastal-boatyard-remnant',{units:stock.cloth.remnant}));
  if(stock.thread.rack)map.objects.push(on('coastalBoatyard-thread-spool','coastalBoatyard-thread-spool','coastalBoatyard-thread-rack','coastal-boatyard-thread'));
  const board=map.objects.find(o=>o.id==='coastalBoatyard-measurement-card');board.measuredUnits=w.measured?coastalBoatyardPatchUnits(w.variant):null;
 }
 if(id==='coastalBoatyardRecords')map.objects.find(o=>o.id==='coastalBoatyard-record-current-card').measuredUnits=w.revised?coastalBoatyardPatchUnits(w.variant):null;
 return map;
}
const grips={down:{x:0,y:10,layer:'front'},left:{x:-6,y:8,layer:'front'},right:{x:6,y:8,layer:'front'},up:{x:6,y:8,layer:'behind'}};
export function coastalBoatyardPlayerCarry(work,dir='down'){
 const w=validateCoastalBoatyardWork(work);if(!w.held||!Object.hasOwn(grips,dir))return null;
 const asset=w.held==='kit'?'kit-held':w.held==='raw-patch'?'patch-held':'patch-stitched';
 return {carryAsset:'coastalBoatyard-'+asset,carryGrip:{...grips[dir]},scale:1,owner:'player',item:w.held};
}
export function coastalBoatyardProjection(work){
 const w=validateCoastalBoatyardWork(work);return {maps:Object.fromEntries(Object.keys(COASTAL_BOATYARD_SPACES).map(id=>[id,projectCoastalBoatyardSpace(id,w)])),stock:coastalBoatyardStock(w),held:coastalBoatyardPlayerCarry(w),hullRepaired:w.tasks.length>=4,sailRepaired:w.tasks.length===7,launched:false};
}

// The shared compiler does not register native-art supports. Derive this cradle from its actual sprite.
export function coastalBoatyardCradleSupport(map){
 if(map?.id!=='coastalBoatyardSlip')return map;
 const cradle=map.sprites.find(s=>s.objectId==='coastalBoatyard-cradle'),boat=map.sprites.find(s=>s.objectId==='coastalBoatyard-boat');
 if(!cradle||!boat||cradle.width!==96||cradle.height!==48||boat.width!==96||boat.height!==64||boat.x!==cradle.x||boat.y+boat.height!==cradle.y+cradle.height)throw Error('Invalid actual Boatyard cradle attachment');
 const support={id:'coastalBoatyard-cradle',kind:'native-cradle',x:cradle.x,y:cradle.y+20,width:cradle.width,height:12};
 return {...map,supports:[...map.supports.filter(s=>s.id!==support.id),support],sprites:map.sprites.map(s=>s===boat?{...s,supportId:support.id}:s)};
}
