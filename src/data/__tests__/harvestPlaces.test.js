import {describe,it,expect} from 'vitest';
import {HARVEST_IDS,HARVEST_ART,HARVEST_CAST,HARVEST_WORKER_STATIONS,HARVEST_WORKER_GRIPS} from '../oasis/harvestPlaces.js';
import {OPENING_PLACEMENTS,getOpeningMap,openingBlocked} from '../opening/placements.js';
import {freshHarvest,applyHarvestEvent,validateHarvest,harvestStock,FARM_HARVEST_CONVERSATIONS} from '../oasis/harvest.js';
const project=(id,s)=>getOpeningMap(id,{},null,undefined,{harvest:s});
const emit=(s,e)=>{applyHarvestEvent(s,e,true);expect(validateHarvest(s)).toEqual(s);};
const asset=(map,s,id)=>project(map,s).sprites.find(p=>p.objectId==='harvest-'+id).asset;
describe('Harvest native construction',()=>{
 it('preserves the six planned identities and appends seven faceless people after the prior cast',()=>{
  expect(Object.values(HARVEST_IDS)).toEqual(['harvest-green','field-route','assembly-barn','communal-kitchen','seed-library','camp-road'].map(id=>'farmland:harvest:'+id));
  expect(OPENING_PLACEMENTS.peopleRows.slice(130,137).map(id=>OPENING_PLACEMENTS.castKeys[id])).toEqual(HARVEST_CAST.map(p=>p[2]));
  expect(new Set(OPENING_PLACEMENTS.peopleRows).size).toBe(OPENING_PLACEMENTS.peopleRows.length);
  expect(Object.values(HARVEST_ART).every(a=>a.original==='scripts/build-harvest-assets.py')).toBe(true);
 });
 it('makes all six observations, supported studies, people and doors reachable from clear arrivals',()=>{
  for(const id of Object.keys(HARVEST_IDS)){
   const map=getOpeningMap(id),queue=[[map.start.x,map.start.y]],seen=new Set(queue.map(p=>p.join(',')));
   expect(openingBlocked(map,...queue[0]),id+' start').toBe(false);
   for(let i=0;i<queue.length;i++)for(const[dx,dy]of [[0,1],[0,-1],[1,0],[-1,0]]){const[x,y]=queue[i],p=[x+dx,y+dy],key=p.join(',');if(!seen.has(key)&&!openingBlocked(map,...p)){seen.add(key);queue.push(p);}}
   for(const target of [...map.interactions.filter(i=>i.activity||i.warp),...map.people]){
    const b=target.bounds||{x:target.x,y:target.y,width:1,height:1};expect(queue.some(([x,y])=>Math.max(b.x-x,0,x-(b.x+b.width-1))+Math.max(b.y-y,0,y-(b.y+b.height-1))<=1),id+':'+target.id).toBe(true);
    if(target.warp){const to=getOpeningMap(target.warp.to);expect(openingBlocked(to,target.warp.x,target.warp.y),id+':'+target.id+' arrival').toBe(false);expect(to.interactions.some(i=>i.warp&&i.x===target.warp.x&&i.y===target.warp.y),id+' arrival off portal').toBe(false);}
   }
   for(const sprite of map.sprites.filter(p=>p.supportId))expect(map.supports.some(s=>s.id===sprite.supportId)).toBe(true);
  }
 });
 it('keeps crop footprints solid and paths dry, with only the visible barn door carved from its front',()=>{
  const field=getOpeningMap('harvestfieldroute'),green=getOpeningMap('harvestgreen');
  expect(openingBlocked(field,18,21,false)).toBe(true);expect(openingBlocked(field,18,23,false)).toBe(false);
  expect(openingBlocked(field,21,28,false)).toBe(false);expect(openingBlocked(field,23,31,false)).toBe(false);
  expect(openingBlocked(green,15,13,false)).toBe(true);expect(openingBlocked(green,16,13,false)).toBe(false);expect(openingBlocked(green,16,15,false)).toBe(false);
  expect(green.sprites.find(p=>p.objectId==='harvest-barn-front')).toMatchObject({x:192,y:112,width:128,height:112});
 });
 it('places each worker home and service square on clear ground next to its own work surface',()=>{
  for(const [role,t]of Object.entries(HARVEST_WORKER_STATIONS)){
   for(const key of ['home','site']){const p=t[key];expect(openingBlocked(getOpeningMap(p.map),p.x,p.y,false),role+':'+key).toBe(false);}
   const p=t.site,b=getOpeningMap(p.map).interactions.find(i=>i.id==='harvest-'+({coordinator:'plan-table',grower:'ready-stock',carrier:'field-counter',cook:'kitchen-preparation'}[role])).bounds;
   expect(Math.max(b.x-p.x,0,p.x-(b.x+b.width-1))+Math.max(b.y-p.y,0,p.y-(b.y+b.height-1)),role+' service adjacency').toBe(1);
  }
 });
 it('shows one stock location at a time through gathering, barn allocation, kitchen preparation and serving',()=>{
  const s=freshHarvest(),total=()=>expect(Object.values(harvestStock(s)).reduce((a,b)=>a+b,0)).toBe(3);
  total();expect(asset('harvestfieldroute',s,'ready-stock')).toBe('farm-harvest-ready-stock-3');
  emit(s,{type:'skip',id:'plan'});for(const [id,task]of [['grower','gather'],['carrier','carry'],['cook','prepare']])emit(s,{type:'assign',id,task,map:'harvestgreen'});
  emit(s,{type:'gather',role:'grower',map:'harvestfieldroute',item:'harvest-produce',quantity:3});total();
  expect(asset('harvestfieldroute',s,'ready-stock')).toBe('farm-harvest-ready-stock-0');expect(asset('harvestfieldroute',s,'field-counter')).toBe('farm-harvest-field-counter-3');
  emit(s,{type:'skip',id:'gather'});
  for(let turn=0;turn<5;turn++){const t=FARM_HARVEST_CONVERSATIONS[1].turns[turn];emit(s,{type:'hear',id:'carrier',turn});for(const id of t.choices)emit(s,{type:'model',id});if(t.repeat)emit(s,{type:'replay'});emit(s,{type:'answer',id:'carrier',turn,selected:t.answer,mode:'selected',token:'native-'+turn,at:turn+1});}
  emit(s,{type:'collect-barn',role:'carrier',map:'harvestfieldroute',item:'harvest-produce',quantity:3});total();
  expect(asset('harvestfieldroute',s,'field-counter')).toBe('farm-harvest-field-counter-0');expect(project('harvestfieldroute',s).harvestCargo).toEqual({role:'carrier',item:'harvest-produce',quantity:3});
  emit(s,{type:'place-barn',role:'carrier',map:'harvestbarn',item:'harvest-produce',quantity:3});total();expect(asset('harvestbarn',s,'barn-counter')).toBe('farm-harvest-barn-counter-3');
  emit(s,{type:'allocate',map:'harvestbarn',meal:2,reserve:1});total();expect(asset('harvestbarn',s,'barn-counter')).toBe('farm-harvest-barn-counter-0');expect(asset('harvestbarn',s,'reserve-shelf')).toBe('farm-harvest-reserve-1');expect(asset('harvestbarn',s,'meal-counter')).toBe('farm-harvest-meal-counter-2');
  emit(s,{type:'skip',id:'kitchen-plan'});emit(s,{type:'collect-meal',role:'carrier',map:'harvestbarn',item:'harvest-produce',quantity:2});total();expect(project('harvestbarn',s).harvestCargo.quantity).toBe(2);
  emit(s,{type:'place-meal',role:'carrier',map:'harvestkitchen',item:'harvest-produce',quantity:2});total();expect(asset('harvestkitchen',s,'kitchen-preparation')).toBe('farm-harvest-preparation-raw');
  emit(s,{type:'prepare',role:'cook',map:'harvestkitchen',step:1});total();expect(asset('harvestkitchen',s,'kitchen-preparation')).toBe('farm-harvest-preparation-working');
  emit(s,{type:'prepare',role:'cook',map:'harvestkitchen',step:2});total();expect(asset('harvestkitchen',s,'kitchen-preparation')).toBe('farm-harvest-preparation-ready');
  emit(s,{type:'serve',role:'cook',map:'harvestkitchen',item:'harvest-produce',quantity:2});total();expect(asset('harvestkitchen',s,'kitchen-preparation')).toBe('farm-harvest-preparation-empty');expect(asset('harvestkitchen',s,'serving-table')).toBe('farm-harvest-serving-2');expect(asset('harvestbarn',s,'reserve-shelf')).toBe('farm-harvest-reserve-1');expect(project('harvestkitchen',s).harvestCargo).toBeNull();
 });
 it('keeps each main work surface fully visible in the arrival phone view and library cards in the laptop view',()=>{
  for(const [id,objects]of Object.entries({harvestgreen:['plan-table'],harvestfieldroute:['ready-stock','field-counter'],harvestbarn:['barn-counter','reserve-shelf'],harvestkitchen:['kitchen-preparation','serving-table'],seedlibrary:['family-cards','season-cards','personal-card']})){
   const map=getOpeningMap(id),left=Math.round(map.start.x*16+8-195/2);
   for(const object of objects){const p=map.sprites.find(p=>p.objectId==='harvest-'+object);expect(p.x,id+':'+object+' left edge').toBeGreaterThanOrEqual(left);expect(p.x+p.width,id+':'+object+' right edge').toBeLessThanOrEqual(left+195);}
  }
  const map=getOpeningMap('seedlibrary'),top=Math.round(map.start.y*16+8-192/2);
  for(const id of ['family-cards','season-cards','personal-card','scholar-folio']){const p=map.sprites.find(p=>p.objectId==='harvest-'+id);expect(p.y,id+' top edge').toBeGreaterThanOrEqual(top);expect(p.y+p.height,id+' bottom edge').toBeLessThanOrEqual(top+192);}
 });
 it('keeps construction from inventing worker arrival, learning, a scholar meeting or manuscript page',()=>{
  const s=freshHarvest();emit(s,{type:'skip',id:'work'});
  for(const id of Object.keys(HARVEST_IDS))expect(project(id,s).people).toEqual(getOpeningMap(id).people);
  expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);expect(asset('seedlibrary',s,'scholar-folio')).toBe('farm-harvest-folio-empty');
  const road=getOpeningMap('workshopcourt').interactions.find(i=>i.warp?.to==='harvestgreen');expect(road.requires).toEqual(['farmWorkshopsPassed']);expect(road.requiresMasterPage).toBe('desert_marketplace');expect(openingBlocked(getOpeningMap('workshopcourt'),road.x,road.y)).toBe(false);
  const portals=getOpeningMap('camproad').interactions.filter(i=>i.warp);
  expect(portals.map(i=>i.warp.to)).toEqual(['harvestgreen','welcomecircle']);
  expect(portals[1]).toMatchObject({requires:['farmlandMasterPassed'],requiresMasterPage:'farmland'});
 });
 it('uses a dedicated hand-sized worker bundle and all sixteen grips, distinct from the older date basket',()=>{
  for(const n of [2,3])expect(HARVEST_ART['farm-harvest-held-produce-'+n]).toMatchObject({w:16,h:12});
  expect(OPENING_PLACEMENTS.harvestWorkerGrips).toEqual(HARVEST_WORKER_GRIPS);expect(OPENING_PLACEMENTS.harvestWorkerGrips).not.toEqual(OPENING_PLACEMENTS.harvestGrips);
  for(const frames of Object.values(HARVEST_WORKER_GRIPS)){expect(frames.map(g=>g.frame)).toEqual([0,1,2,3]);expect(frames.every(g=>Number.isInteger(g.x)&&Number.isInteger(g.y)&&['front','behind'].includes(g.layer))).toBe(true);}
 });
});
