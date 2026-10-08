import {describe,it,expect} from 'vitest';
import {FARM_WORKSHOPS_IDS,FARM_WORKSHOPS_ART,FARM_WORKSHOPS_CAST,FARM_WORKSHOPS_GRIPS,FARM_WORKSHOPS_MAKER_STATIONS} from '../oasis/farmWorkshopsPlaces.js';
import {OPENING_PLACEMENTS,getOpeningMap,openingBlocked} from '../opening/placements.js';
import {freshFarmWorkshops,applyFarmWorkshopsEvent,validateFarmWorkshops,farmWorkshopsCargo} from '../oasis/farmWorkshops.js';
const project=(map,s)=>getOpeningMap(map,{},null,undefined,{farmWorkshops:s});
const emit=(s,e)=>{applyFarmWorkshopsEvent(s,e,true);expect(validateFarmWorkshops(s)).toEqual(s);};
describe('Farm Workshops native construction',()=>{
 it('preserves six stable IDs and appends six faceless rows without changing earlier identities',()=>{
  expect(Object.values(FARM_WORKSHOPS_IDS)).toEqual(['workshop-court','mill-route','mill','joinery','seed-store','apprentice-home'].map(id=>'farmland:workshops:'+id));
  expect(OPENING_PLACEMENTS.peopleRows.slice(124,130).map(id=>OPENING_PLACEMENTS.castKeys[id])).toEqual(FARM_WORKSHOPS_CAST.map(p=>p[2]));
  expect(Object.keys(FARM_WORKSHOPS_ART)).toHaveLength(47);expect(Object.values(FARM_WORKSHOPS_ART).every(a=>a.original==='scripts/build-farm-workshops-assets.py')).toBe(true);
 });
 it('keeps every observation, door and useful interaction reachable and every portal arrival clear',()=>{
  for(const id of Object.keys(FARM_WORKSHOPS_IDS)){
   const map=getOpeningMap(id),queue=[[map.start.x,map.start.y]],seen=new Set(queue.map(p=>p.join(',')));
   expect(openingBlocked(map,...queue[0])).toBe(false);
   for(let i=0;i<queue.length;i++)for(const[dx,dy]of [[0,1],[0,-1],[1,0],[-1,0]]){const[x,y]=queue[i],p=[x+dx,y+dy],key=p.join(',');if(!seen.has(key)&&!openingBlocked(map,...p)){seen.add(key);queue.push(p);}}
   for(const target of map.interactions.filter(i=>i.activity||i.warp)){
    const b=target.bounds;expect(queue.some(([x,y])=>Math.max(b.x-x,0,x-(b.x+b.width-1))+Math.max(b.y-y,0,y-(b.y+b.height-1))<=1),id+':'+target.id).toBe(true);
    if(target.warp){expect(openingBlocked(getOpeningMap(target.warp.to),target.warp.x,target.warp.y),id+':'+target.id+' arrival').toBe(false);expect(getOpeningMap(target.warp.to).interactions.some(i=>i.warp&&i.x===target.warp.x&&i.y===target.warp.y),id+' arrival is off portal').toBe(false);}
   }
   for(const sprite of map.sprites.filter(p=>p.supportId))expect(map.supports.some(s=>s.id===sprite.supportId)).toBe(true);
  }
 });
 it('uses a supported shaft and four native sail frames with collision restricted to the mill body',()=>{
  const map=getOpeningMap('millroute'),sails=map.sprites.find(p=>p.objectId==='farm-workshops-mill-sails');expect(sails).toMatchObject({asset:'farm-workshops-mill-sails',width:128,height:128,frames:4,animated:true,frameMs:520});
  expect(map.collision.some(c=>c.id==='farm-workshops-mill-sails')).toBe(false);expect(openingBlocked(map,54,18,false)).toBe(true);expect(openingBlocked(map,56,21,false)).toBe(false);
 });
 it('puts maker home/service positions on clear squares, with distinct input and receiving surfaces',()=>{
  for(const stations of Object.values(FARM_WORKSHOPS_MAKER_STATIONS))for(const key of ['home','site']){const p=stations[key];expect(openingBlocked(getOpeningMap(p.map),p.x,p.y,false)).toBe(false);if(key==='site'){const b=getOpeningMap(p.map).interactions.find(i=>i.id==='farm-workshops-'+(p.map==='farmmill'?'mill':'joinery')+'-station').bounds;expect(Math.max(b.x-p.x,0,p.x-(b.x+b.width-1))+Math.max(b.y-p.y,0,p.y-(b.y+b.height-1))).toBe(1);}}
  for(const id of Object.keys(FARM_WORKSHOPS_IDS))for(const npc of getOpeningMap(id).people)expect(openingBlocked(getOpeningMap(id),npc.x,npc.y,false)).toBe(false);
 });
 it('projects collected stock, placed input, partial production, visible output and delivered output separately',()=>{
  const s=freshFarmWorkshops();emit(s,{type:'skip',id:'mill-plan'});emit(s,{type:'reserve',id:'mill',map:'workshopseedstore',input:'wheat-parcel',quantity:1});
  const stock=()=>project('workshopseedstore',s).sprites.find(p=>p.objectId==='farm-workshops-wheat-stock').asset;
  const station=()=>project('farmmill',s).sprites.find(p=>p.objectId==='farm-workshops-mill-station').asset;
  expect(stock()).toBe('farm-workshops-wheat-stock-2');emit(s,{type:'collect-input',id:'mill',map:'workshopseedstore',input:'wheat-parcel',quantity:1});expect(stock()).toBe('farm-workshops-wheat-stock-1');expect(farmWorkshopsCargo(s)?.item).toBe('wheat-parcel');expect(station()).toBe('farm-workshops-mill-station-empty');
  emit(s,{type:'place-input',id:'mill',map:'farmmill',input:'wheat-parcel',quantity:1});expect(station()).toBe('farm-workshops-mill-station-input');
  for(let step=1;step<=3;step++){emit(s,{type:'produce',id:'mill',map:'farmmill',step});expect(station()).toBe('farm-workshops-mill-station-'+(step===3?'output':'working-'+step));}
  emit(s,{type:'collect-output',id:'mill',map:'farmmill',output:'flour-parcel',quantity:1});expect(station()).toBe('farm-workshops-mill-station-collected');expect(project('farmmill',s).farmWorkshopsCargo?.item).toBe('flour-parcel');
  emit(s,{type:'deliver',id:'mill',map:'workshopcourt',output:'flour-parcel',quantity:1});expect(project('workshopcourt',s).sprites.find(p=>p.objectId==='farm-workshops-flour-receiving-table').asset).toBe('farm-workshops-flour-delivery-1');
 });
 it('keeps construction projection from inventing actual maker movement, learning or new trial state',()=>{
  const s=freshFarmWorkshops();emit(s,{type:'skip',id:'work'});expect(project('farmmill',s).people.map(p=>({id:p.id,x:p.x,y:p.y}))).toEqual(getOpeningMap('farmmill').people.map(p=>({id:p.id,x:p.x,y:p.y})));
  expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);expect(s.makers).toEqual(Object.fromEntries(Object.entries(FARM_WORKSHOPS_MAKER_STATIONS).map(([id,t])=>[id,t.home])));expect(s.productionMinute).toEqual({mill:null,joinery:null});
 });
 it('uses four dedicated native held grids and every direction/frame grip instead of inventory icon scaling',()=>{
  expect(FARM_WORKSHOPS_ART['farm-workshops-held-wheat']).toMatchObject({w:10,h:12});expect(FARM_WORKSHOPS_ART['farm-workshops-held-planks']).toMatchObject({w:20,h:7});expect(FARM_WORKSHOPS_ART['farm-workshops-held-tray']).toMatchObject({w:18,h:10});
  for(const grips of Object.values(FARM_WORKSHOPS_GRIPS))for(const frames of Object.values(grips)){expect(frames.map(g=>g.frame)).toEqual([0,1,2,3]);expect(frames.every(g=>Number.isInteger(g.x)&&Number.isInteger(g.y)&&['front','behind'].includes(g.layer))).toBe(true);}
 });
});
