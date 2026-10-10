import {describe,it,expect} from 'vitest';
import {buildOpeningPlacements,openingBlocked,OPENING_PLACE_IDS} from '../opening/placements.js';
import {BEDOUIN_WEAVERS_SPACES as spaces,BEDOUIN_WEAVERS_IDS as ids,BEDOUIN_WEAVERS_ART as assets,BEDOUIN_WEAVERS_CAST as cast,BEDOUIN_WEAVERS_STATIONS as stations,BEDOUIN_WEAVERS_GRIPS as grips} from '../oasis/bedouinWeaversPlaces.js';
import {nativeSpaceBlocked} from '../oasis/nativePlaceTools.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import draft from '../../../docs/complete-game/bedouin-weavers-content-draft.json';
const base=buildOpeningPlacements(),data=buildOpeningPlacements({spaces,ids,assets,cast});
const reach=map=>{
 const seen=new Set(),queue=[[map.start.x,map.start.y]];
 for(let i=0;i<queue.length;i++){
  const[x,y]=queue[i],key=x+','+y;
  if(seen.has(key)||openingBlocked(map,x,y))continue;
  seen.add(key);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])queue.push([x+dx,y+dy]);
 }
 return seen;
};
describe('registered shared Weavers construction',()=>{
 it('registers the six inspected maps and appends six cast rows without duplicating optional compilation',()=>{
  expect(Object.values(ids)).toHaveLength(6);expect(Object.keys(ids).every(id=>OPENING_PLACE_IDS.includes(id))).toBe(true);
  expect((Object.keys(base.maps)).length).toBeGreaterThanOrEqual(212);expect((base.peopleRows).length).toBeGreaterThanOrEqual(198);
  expect((data.peopleRows).length).toBeGreaterThanOrEqual(198);expect(data.peopleRows).toEqual(base.peopleRows);
  for(const[id,map]of Object.entries(base.maps))expect(data.maps[id],id).toEqual(map);
 });
 for(const id of Object.keys(ids))it(id+' reaches its conversations, comparisons and real returns',()=>{
  const map=data.maps[id],seen=reach(map);
  expect(openingBlocked(map,map.start.x,map.start.y)).toBe(false);
  for(const p of map.people){
   expect(openingBlocked(map,p.x,p.y,false),p.id).toBe(false);
   expect([[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>seen.has((p.x+dx)+','+(p.y+dy))),p.id+' approach').toBe(true);
  }
  for(const o of map.interactions.filter(o=>o.warp||o.activity)){
   if(o.warp){
    expect(seen.has(o.x+','+o.y),o.id).toBe(true);
    const target=data.maps[o.warp.to];expect(target,o.id).toBeTruthy();expect(openingBlocked(target,o.warp.x,o.warp.y),o.id+' arrival').toBe(false);
   }else{
    const cells=[];
    for(let x=o.x;x<o.x+(o.w||1);x++)cells.push([x,o.y-1],[x,o.y+(o.h||1)]);
    for(let y=o.y;y<o.y+(o.h||1);y++)cells.push([o.x-1,y],[o.x+(o.w||1),y]);
    expect(cells.some(([x,y])=>seen.has(x+','+y)),o.id).toBe(true);
   }
  }
 });
 it('keeps every supply, loom, drying and report working position reachable from its room start',()=>{
  for(const position of Object.values(stations.weaver).filter(p=>typeof p==='object')){
   const map=data.maps[position.map];
   expect(nativeSpaceBlocked(spaces[position.map],position.x,position.y),JSON.stringify(position)).toBe(false);
   expect(reach({...map,people:map.people.filter(p=>p.id!=='haniyaweaver')}).has(position.x+','+position.y),JSON.stringify(position)).toBe(true);
  }
 });
 it('gives samples and journals real tables and leaves all four interior doorways clear',()=>{
  for(const[id,space]of Object.entries(spaces)){
   for(const o of space.objects.filter(o=>o.on))expect(space.objects.some(s=>s.id===o.on&&s.kind==='table'),o.id).toBe(true);
   expect(space.objects.some(o=>o.kind==='jars-out'||o.kind==='waterjar'&&!o.on),id+' unsupported jars').toBe(false);
   if(space.interior)expect(data.maps[id].interactions.some(o=>o.warp&&o.y===20)).toBe(true);
  }
 });
 it('uses fixed native loom and frame dimensions for all stages, with sixteen authored grip entries',()=>{
  expect(Object.keys(assets)).toHaveLength(52);
  for(const[id,a]of Object.entries(assets)){
   expect(a.original).toBe('scripts/build-bedouin-weavers-assets.py');
   if(id.includes('loom-')&&!id.endsWith('pull-cord')||id.includes('cloth-frame-'))expect([a.w,a.h]).toEqual([96,80]);
  }
  expect(Object.keys(grips)).toEqual(['down','left','right','up']);
  for(const[dir,frames]of Object.entries(grips)){
   expect(frames.map(g=>g.frame)).toEqual([0,1,2,3]);expect(frames.every(g=>g.layer===(dir==='up'?'behind':'front'))).toBe(true);
  }
 });
 it('registers the twelve inspected forms and retains eight earlier word definitions',()=>{
  expect(Object.keys(draft.words)).toHaveLength(12);expect(draft.reuse).toHaveLength(8);
  for(const[key,w]of Object.entries(draft.words)){
   expect(NATIVE_WORDS[key]?.ar,key+' retains its inspected form').toBe(w.ar);expect(w.review).toBe('pending-native-review');
   expect(w.evidence.inspectedForm).toBe(w.ar);expect(w.evidence.glosses.length).toBeGreaterThan(0);
  }
  for(const key of draft.reuse)expect(NATIVE_WORDS[key],key).toBeTruthy();
  expect(draft.releaseReady).toBe(false);expect(draft.audio).toBe('not-authored');
 });
});
