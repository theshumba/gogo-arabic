import {describe,it,expect} from 'vitest';
import {buildOpeningPlacements,openingBlocked,OPENING_PLACE_IDS} from '../opening/placements.js';
import {BEDOUIN_HERDS_SPACES as spaces,BEDOUIN_HERDS_IDS as ids,BEDOUIN_HERDS_ART as assets,BEDOUIN_HERDS_CAST as cast,BEDOUIN_HERDS_GROUPS as groups} from '../oasis/bedouinHerdsPlaces.js';
import {nativeSpaceBlocked} from '../oasis/nativePlaceTools.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import draft from '../../../docs/complete-game/bedouin-herds-content-draft.json';
const data=buildOpeningPlacements({spaces,ids,assets,cast});
const reach=map=>{
 const seen=new Set(),queue=[[map.start.x,map.start.y]];
 for(let i=0;i<queue.length;i++){
  const [x,y]=queue[i],key=x+','+y;
  if(seen.has(key)||openingBlocked(map,x,y))continue;
  seen.add(key);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])queue.push([x+dx,y+dy]);
 }
 return seen;
};
describe('shared registered Herds construction',()=>{
 it('registers the six stable IDs and appends six people without duplicating construction inputs',()=>{
  expect(Object.values(ids)).toHaveLength(6);
  expect(Object.keys(ids).every(id=>OPENING_PLACE_IDS.includes(id))).toBe(true);
  expect((buildOpeningPlacements().peopleRows).length).toBeGreaterThanOrEqual(198);
  expect(data.peopleRows).toEqual(buildOpeningPlacements().peopleRows);
  expect((data.peopleRows).length).toBeGreaterThanOrEqual(198);
 });
 for(const id of Object.keys(ids))it(id+' reaches every doorway, person and useful inspection from a clear start',()=>{
  const map=data.maps[id],seen=reach(map);
  expect(openingBlocked(map,map.start.x,map.start.y)).toBe(false);
  for(const p of map.people)expect(openingBlocked(map,p.x,p.y,false),p.id).toBe(false);
  for(const o of map.interactions.filter(o=>o.warp||o.activity)){
   if(o.warp){
    expect(seen.has(o.x+','+o.y),o.id).toBe(true);
    const target=data.maps[o.warp.to];expect(target,o.id).toBeTruthy();
    expect(openingBlocked(target,o.warp.x,o.warp.y),o.id+' arrival').toBe(false);
   }else{
    const cells=[];
    for(let x=o.x;x<o.x+(o.w||1);x++)cells.push([x,o.y-1],[x,o.y+(o.h||1)]);
    for(let y=o.y;y<o.y+(o.h||1);y++)cells.push([o.x-1,y],[o.x+(o.w||1),y]);
    expect(cells.some(([x,y])=>seen.has(x+','+y)),o.id).toBe(true);
   }
  }
  for(const p of map.people)expect([[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>seen.has((p.x+dx)+','+(p.y+dy))),p.id+' conversation approach').toBe(true);
 });
 it('keeps three-square camel footprints and both lanes clear all the way to their bays',()=>{
  for(const g of Object.values(groups)){
   const home=spaces.grazingroute,water=spaces.waterstop;
   const clear=(space,x,y)=>[0,1,2].every(dx=>!nativeSpaceBlocked({...space,objects:space.objects.filter(o=>!o.herdMember)},x+dx,y));
   for(let x=g.home.x-6;x<=75;x++)expect(clear(home,x,g.home.y),'home lane '+x+','+g.home.y).toBe(true);
   for(let x=4;x<=g.water.x;x++)expect(clear(water,x,g.water.y),'water lane '+x+','+g.water.y).toBe(true);
   const members=home.objects.filter(o=>g.members.includes(o.id));
   expect(members).toHaveLength(2);expect(members.every(o=>o.w===3&&o.h===1)).toBe(true);
   expect(members[0].x-members[1].x).toBe(6);
  }
 });
 it('gives each room a visible, safe return and keeps papers and water jars on real supports',()=>{
  for(const id of Object.keys(ids)){
   const map=data.maps[id],objects=spaces[id].objects;
   for(const o of objects.filter(o=>o.on))expect(objects.some(s=>s.id===o.on),o.id+' support').toBe(true);
   if(map.interior)expect(map.interactions.some(o=>o.warp&&o.y===20)).toBe(true);
  }
 });
 it('uses unchanged native camel cells and needs no invented vertical animal art',()=>{
  for(const [id,meta] of Object.entries(assets).filter(([id])=>id.includes('camel-'))){
   expect(id.endsWith('left')||id.endsWith('right')).toBe(true);
   expect(meta.cellWidth||48).toBe(48);expect(meta.h).toBe(32);expect(meta.w/meta.frames).toBe(48);
   expect(meta.source).toBe('public/assets/kenmi/desert/animals/camel/camel-1.png');
  }
 });
 it('registers twelve inspected definitions with pending review and eight unchanged known keys',()=>{
  expect(Object.keys(draft.words)).toHaveLength(12);expect(draft.reuse).toHaveLength(8);
  for(const [key,word] of Object.entries(draft.words)){
   expect(NATIVE_WORDS[key].ar,key).toBe(word.ar);expect(word.review).toBe('pending-native-review');
   expect(word.evidence.inspectedForm).toBe(word.ar);expect(word.evidence.glosses.length).toBeGreaterThan(0);
  }
  for(const key of draft.reuse)expect(NATIVE_WORDS[key],key).toBeTruthy();
  expect(draft.releaseReady).toBe(false);
 });
});
